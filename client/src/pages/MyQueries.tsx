import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, ChevronDown, RefreshCw, MessageSquare, Clock, CheckCircle2, XCircle, Inbox } from 'lucide-react';
import { AnimatedSection } from '../components/animations/AnimatedSection';
import { config } from '../utils/config';
import { useAppSelector } from '../store/hooks';
import { selectUserQueries, selectCurrentEmail } from '../store/queriesSlice';

interface ContactQuery {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  practiceArea?: string;
  status: 'new' | 'in-progress' | 'contacted' | 'closed';
  createdAt: string;
  adminReply?: string;
}

type SortOption = 'newest' | 'oldest' | 'status';
type StatusFilter = 'all' | 'new' | 'in-progress' | 'contacted' | 'closed';

export const MyQueries: React.FC = () => {
  const navigate = useNavigate();
  const savedQueries = useAppSelector(selectUserQueries);
  const savedEmail = useAppSelector(selectCurrentEmail);
  
  const [queries, setQueries] = useState<ContactQuery[]>([]);
  const [filteredQueries, setFilteredQueries] = useState<ContactQuery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (savedQueries.length > 0 && savedEmail) {
      fetchQueries();
    }
  }, [savedQueries, savedEmail]);

  useEffect(() => {
    filterAndSortQueries();
  }, [queries, searchTerm, statusFilter, sortBy]);

  const fetchQueries = async () => {
    setLoading(true);
    setError('');
    try {
      const url = `${config.apiUrl}/contact/my-queries?email=${encodeURIComponent(savedEmail || '')}`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (response.ok) {
        const savedIds = savedQueries.map(q => q.id);
        const filteredQueries = data.data.filter((q: ContactQuery) => savedIds.includes(q._id));
        setQueries(filteredQueries);
      } else {
        setError(data.message || 'Failed to fetch queries');
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortQueries = () => {
    let result = [...queries];
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(q => 
        q.name.toLowerCase().includes(term) ||
        q.message.toLowerCase().includes(term) ||
        (q.practiceArea && q.practiceArea.toLowerCase().includes(term))
      );
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(q => q.status === statusFilter);
    }
    
    result.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'status':
          const statusOrder = { 'new': 0, 'in-progress': 1, 'contacted': 2, 'closed': 3 };
          return statusOrder[a.status] - statusOrder[b.status];
        default:
          return 0;
      }
    });
    
    setFilteredQueries(result);
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'new':
        return { color: 'bg-blue-50 border-blue-200 text-blue-700', icon: Inbox, label: 'New' };
      case 'in-progress':
        return { color: 'bg-amber-50 border-amber-200 text-amber-700', icon: Clock, label: 'In Progress' };
      case 'contacted':
        return { color: 'bg-green-50 border-green-200 text-green-700', icon: CheckCircle2, label: 'Contacted' };
      case 'closed':
        return { color: 'bg-gray-50 border-gray-200 text-gray-700', icon: XCircle, label: 'Closed' };
      default:
        return { color: 'bg-gray-50 border-gray-200 text-gray-700', icon: Inbox, label: status };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getQueryStats = () => {
    const total = queries.length;
    const newCount = queries.filter(q => q.status === 'new').length;
    const inProgress = queries.filter(q => q.status === 'in-progress').length;
    const contacted = queries.filter(q => q.status === 'contacted').length;
    return { total, new: newCount, inProgress, contacted };
  };

  const stats = getQueryStats();

  if (savedQueries.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-heading text-2xl font-semibold text-primary mb-3">No Queries Yet</h2>
          <p className="text-text-secondary mb-8 leading-relaxed">
            You haven't submitted any consultation requests yet. Get started by contacting us about your legal matter.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Submit a Query
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <h1 className="font-heading text-xl font-semibold text-primary">My Queries</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="py-8 md:py-12">
        <div className="container-narrow max-w-5xl">
          <AnimatedSection className="mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-sm text-text-secondary mb-1">Total Queries</p>
                <p className="font-heading text-2xl font-bold text-primary">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-sm text-text-secondary mb-1">New</p>
                <p className="font-heading text-2xl font-bold text-blue-600">{stats.new}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-sm text-text-secondary mb-1">In Progress</p>
                <p className="font-heading text-2xl font-bold text-amber-600">{stats.inProgress}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-sm text-text-secondary mb-1">Contacted</p>
                <p className="font-heading text-2xl font-bold text-green-600">{stats.contacted}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-border p-4 md:p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search by name, message, or practice area..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg hover:bg-surface transition-colors"
                  >
                    <Filter className="w-4 h-4" />
                    <span className="hidden sm:inline">Filters</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <button
                    onClick={fetchQueries}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg hover:bg-surface transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    <span className="hidden sm:inline">Refresh</span>
                  </button>
                </div>
              </div>

              {showFilters && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-text-secondary">Status:</span>
                    {(['all', 'new', 'in-progress', 'contacted', 'closed'] as StatusFilter[]).map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                          statusFilter === status
                            ? 'bg-primary text-white'
                            : 'bg-surface text-text-secondary hover:bg-border'
                        }`}
                      >
                        {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                      </button>
                    ))}
                    
                    <div className="ml-auto flex items-center gap-2">
                      <span className="text-sm text-text-secondary">Sort:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="px-3 py-1.5 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="status">By Status</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </AnimatedSection>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl border border-border p-6 animate-pulse">
                  <div className="h-4 bg-surface rounded w-1/4 mb-4" />
                  <div className="h-3 bg-surface rounded w-3/4 mb-2" />
                  <div className="h-3 bg-surface rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
              <p className="text-red-700 mb-4">{error}</p>
              <button onClick={fetchQueries} className="btn-primary">
                Try Again
              </button>
            </div>
          ) : filteredQueries.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-text-secondary mb-2">No queries match your filters.</p>
              <button 
                onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}
                className="text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQueries.map((query, index) => {
                const statusConfig = getStatusConfig(query.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <AnimatedSection key={query._id} delay={index * 0.05}>
                    <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
                      <div className={`px-4 md:px-6 py-3 border-b ${statusConfig.color} flex items-center justify-between`}>
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <span className="font-medium text-sm">{statusConfig.label}</span>
                        </div>
                        <span className="text-xs opacity-75">{formatDate(query.createdAt)}</span>
                      </div>
                      
                      <div className="p-4 md:p-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                          <div>
                            <h3 className="font-heading font-semibold text-primary text-lg">{query.name}</h3>
                            <p className="text-sm text-text-secondary">{query.email}</p>
                            {query.phone && <p className="text-sm text-text-secondary">{query.phone}</p>}
                          </div>
                          {query.practiceArea && (
                            <span className="inline-flex items-center px-3 py-1 bg-surface rounded-full text-sm text-text-secondary self-start">
                              {query.practiceArea}
                            </span>
                          )}
                        </div>
                        
                        <div className="bg-surface rounded-lg p-4 mb-4">
                          <p className="text-text-secondary leading-relaxed">{query.message}</p>
                        </div>
                        
                        {query.adminReply && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <p className="text-xs text-green-700 font-medium mb-1">Response from Virangana Law Chambers:</p>
                            <p className="text-green-800 text-sm">{query.adminReply}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
