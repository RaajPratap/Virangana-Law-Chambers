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
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-heading text-xl font-semibold text-primary mb-2">No Queries Yet</h2>
          <p className="text-text-secondary text-sm mb-6">
            Submit a consultation request to get started.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary text-sm px-4 py-2">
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
          <div className="flex items-center justify-between h-14">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back</span>
            </button>
            <h1 className="font-heading text-lg font-semibold text-primary">My Queries</h1>
            <div className="w-16" />
          </div>
        </div>
      </header>

      <main className="py-4 md:py-6">
        <div className="container-narrow max-w-3xl">
          <AnimatedSection className="mb-4">
            <div className="bg-white rounded-lg border border-border p-3 md:p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search queries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <button
                  onClick={fetchQueries}
                  disabled={loading}
                  className="p-2 border border-border rounded-md hover:bg-surface transition-colors disabled:opacity-50"
                  title="Refresh"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'new', 'in-progress', 'contacted', 'closed'] as StatusFilter[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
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
                  className="ml-auto px-2 py-1 text-xs border border-border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="status">Status</option>
                </select>
              </div>
            </div>
          </AnimatedSection>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg border border-border p-4 animate-pulse">
                  <div className="h-3 bg-surface rounded w-24 mb-3" />
                  <div className="h-3 bg-surface rounded w-3/4 mb-2" />
                  <div className="h-3 bg-surface rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <p className="text-red-700 text-sm mb-3">{error}</p>
              <button onClick={fetchQueries} className="btn-primary text-sm px-4 py-2">
                Try Again
              </button>
            </div>
          ) : filteredQueries.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-secondary text-sm mb-2">No queries found.</p>
              <button 
                onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}
                className="text-primary text-sm hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredQueries.map((query, index) => {
                const statusConfig = getStatusConfig(query.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <AnimatedSection key={query._id} delay={index * 0.03}>
                    <div className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow">
                      <div className={`px-4 py-2 border-b ${statusConfig.color} flex items-center justify-between`}>
                        <div className="flex items-center gap-1.5">
                          <StatusIcon className="w-3.5 h-3.5" />
                          <span className="font-medium text-xs">{statusConfig.label}</span>
                        </div>
                        <span className="text-xs opacity-70">{formatDate(query.createdAt)}</span>
                      </div>
                      
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <h3 className="font-semibold text-primary text-sm">{query.name}</h3>
                            <p className="text-xs text-text-secondary">{query.email}</p>
                          </div>
                          {query.practiceArea && (
                            <span className="text-xs text-text-secondary bg-surface px-2 py-0.5 rounded">
                              {query.practiceArea}
                            </span>
                          )}
                        </div>
                        
                        <p className="text-sm text-text-secondary leading-relaxed mb-3">{query.message}</p>
                        
                        {query.adminReply && (
                          <div className="bg-green-50 border border-green-200 rounded-md p-3 mt-2">
                            <p className="text-xs text-green-700 font-medium mb-1">Response:</p>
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
