import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, RefreshCw, MessageSquare, Clock, CheckCircle2, XCircle, Inbox } from 'lucide-react';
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

  if (savedQueries.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-6">
        <div className="text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-heading text-xl font-semibold text-primary mb-4">No Queries Yet</h2>
          <p className="text-text-secondary mb-8 leading-relaxed">
            Submit a consultation request to get started.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary px-6 py-3">
            Submit a Query
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h1 className="font-heading text-xl font-semibold text-primary">My Queries</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="py-8 md:py-12">
        <div className="max-w-3xl mx-auto px-6">
          <AnimatedSection className="mb-8">
            <div className="bg-white rounded-xl border border-border p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search queries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <button
                  onClick={fetchQueries}
                  disabled={loading}
                  className="p-3 border border-border rounded-lg hover:bg-surface transition-colors disabled:opacity-50"
                  title="Refresh"
                >
                  <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                {(['all', 'new', 'in-progress', 'contacted', 'closed'] as StatusFilter[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                      statusFilter === status
                        ? 'bg-primary text-white'
                        : 'bg-surface text-text-secondary hover:bg-border'
                    }`}
                  >
                    {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </button>
                ))}
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="ml-auto px-4 py-2 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="status">Status</option>
                </select>
              </div>
            </div>
          </AnimatedSection>

          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl border border-border p-6 animate-pulse">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-4 bg-surface rounded w-28" />
                    <div className="h-4 bg-surface rounded w-20" />
                  </div>
                  <div className="h-4 bg-surface rounded w-3/4 mb-4" />
                  <div className="h-4 bg-surface rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
              <p className="text-red-700 mb-6">{error}</p>
              <button onClick={fetchQueries} className="btn-primary px-6 py-3">
                Try Again
              </button>
            </div>
          ) : filteredQueries.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-text-secondary mb-4">No queries found.</p>
              <button 
                onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}
                className="text-primary hover:underline font-medium"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredQueries.map((query, index) => {
                const statusConfig = getStatusConfig(query.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <AnimatedSection key={query._id} delay={index * 0.03}>
                    <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
                      <div className={`px-6 py-4 border-b ${statusConfig.color} flex items-center justify-between`}>
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <span className="font-medium text-sm">{statusConfig.label}</span>
                        </div>
                        <span className="text-sm opacity-70">{formatDate(query.createdAt)}</span>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div>
                            <h3 className="font-semibold text-primary text-base">{query.name}</h3>
                            <p className="text-sm text-text-secondary mt-1">{query.email}</p>
                          </div>
                          {query.practiceArea && (
                            <span className="text-sm text-text-secondary bg-surface px-3 py-1 rounded-lg">
                              {query.practiceArea}
                            </span>
                          )}
                        </div>
                        
                        <p className="text-base text-text-secondary leading-relaxed mb-4">{query.message}</p>
                        
                        {query.adminReply && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                            <p className="text-sm text-green-700 font-medium mb-2">Response:</p>
                            <p className="text-green-800 leading-relaxed">{query.adminReply}</p>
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
