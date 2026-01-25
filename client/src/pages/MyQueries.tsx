import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  MessageSquare, 
  RefreshCw, 
  User, 
  Tag,
  Search,
  Filter,
  ChevronDown,
  Inbox,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';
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

const QueryCardSkeleton = () => (
  <div className="bg-white rounded-xl border border-border overflow-hidden animate-pulse">
    <div className="h-12 bg-gray-100 border-b" />
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-10 bg-gray-100 rounded-lg" />
        <div className="h-10 bg-gray-100 rounded-lg" />
      </div>
      <div className="h-20 bg-gray-100 rounded-lg" />
    </div>
  </div>
);

const EmptyState = ({ onNavigate }: { onNavigate: () => void }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4">
    <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-6">
      <Inbox className="w-12 h-12 text-text-secondary/50" />
    </div>
    <h3 className="font-heading text-xl font-semibold text-primary mb-2">
      No Queries Found
    </h3>
    <p className="text-text-secondary text-center max-w-md mb-8">
      You haven&apos;t submitted any consultation requests yet. Get in touch with us to discuss your legal matter.
    </p>
    <button onClick={onNavigate} className="btn-primary">
      Submit a Query
    </button>
  </div>
);

export const MyQueries: React.FC = () => {
  const navigate = useNavigate();
  const savedQueries = useAppSelector(selectUserQueries);
  const savedEmail = useAppSelector(selectCurrentEmail);
  
  const [queries, setQueries] = useState<ContactQuery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (savedQueries.length > 0 && savedEmail) {
      fetchQueries();
    }
  }, [savedQueries, savedEmail]);

  const fetchQueries = async () => {
    setLoading(true);
    setError('');
    try {
      const url = \`\${config.apiUrl}/contact/my-queries?email=\${encodeURIComponent(savedEmail || '')}\`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (response.ok) {
        setQueries(data.data);
      } else {
        setError(data.message || 'Failed to fetch queries');
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedQueries = useMemo(() => {
    let result = [...queries];

    // Apply search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(q => 
        q.name.toLowerCase().includes(term) ||
        q.message.toLowerCase().includes(term) ||
        (q.practiceArea && q.practiceArea.toLowerCase().includes(term))
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(q => q.status === statusFilter);
    }

    // Apply sorting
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

    return result;
  }, [queries, searchTerm, sortBy, statusFilter]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'new':
        return { 
          color: 'bg-blue-50 text-blue-700 border-blue-200', 
          icon: Clock,
          label: 'New'
        };
      case 'in-progress':
        return { 
          color: 'bg-amber-50 text-amber-700 border-amber-200', 
          icon: RefreshCw,
          label: 'In Progress'
        };
      case 'contacted':
        return { 
          color: 'bg-green-50 text-green-700 border-green-200', 
          icon: CheckCircle2,
          label: 'Contacted'
        };
      case 'closed':
        return { 
          color: 'bg-gray-50 text-gray-700 border-gray-200', 
          icon: XCircle,
          label: 'Closed'
        };
      default:
        return { 
          color: 'bg-gray-50 text-gray-700 border-gray-200', 
          icon: Clock,
          label: status
        };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return \`\${diffDays} days ago\`;
    } else {
      return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }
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
      <div className="min-h-screen bg-surface">
        <header className="bg-white border-b border-border sticky top-0 z-50">
          <div className="container-custom py-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/')} 
                className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <h1 className="font-heading text-xl font-semibold text-primary">My Queries</h1>
            </div>
          </div>
        </header>
        <main className="container-custom py-8">
          <EmptyState onNavigate={() => navigate('/#contact')} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/')} 
                className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Back to Home</span>
              </button>
            </div>
            <h1 className="font-heading text-xl font-semibold text-primary hidden sm:block">My Queries</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-text-secondary hidden md:block">{savedEmail}</span>
              <button
                onClick={fetchQueries}
                disabled={loading}
                className="flex items-center gap-2 px-3 py-2 text-sm border border-border rounded-lg hover:bg-surface transition-colors disabled:opacity-50"
              >
                <RefreshCw className={\`w-4 h-4 \${loading ? 'animate-spin' : ''}\`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container-custom py-6 lg:py-8">
        <div className="max-w-5xl mx-auto">
          {/* Stats Overview */}
          <AnimatedSection className="mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <div className="bg-white rounded-xl border border-border p-4">
                <p className="text-sm text-text-secondary mb-1">Total Queries</p>
                <p className="font-heading text-2xl font-semibold text-primary">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl border border-border p-4">
                <p className="text-sm text-text-secondary mb-1">New</p>
                <p className="font-heading text-2xl font-semibold text-blue-600">{stats.new}</p>
              </div>
              <div className="bg-white rounded-xl border border-border p-4">
                <p className="text-sm text-text-secondary mb-1">In Progress</p>
                <p className="font-heading text-2xl font-semibold text-amber-600">{stats.inProgress}</p>
              </div>
              <div className="bg-white rounded-xl border border-border p-4">
                <p className="text-sm text-text-secondary mb-1">Contacted</p>
                <p className="font-heading text-2xl font-semibold text-green-600">{stats.contacted}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Search and Filters */}
          <AnimatedSection delay={0.1} className="mb-6">
            <div className="bg-white rounded-xl border border-border p-4 space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search by name, message, or practice area..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                />
              </div>

              {/* Filter Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-4 py-2 text-sm border border-border rounded-lg hover:bg-surface transition-colors"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  <ChevronDown className={\`w-4 h-4 transition-transform \${showFilters ? 'rotate-180' : ''}\`} />
                </button>

                <div className="flex items-center gap-2 ml-auto">
                  <span className="text-sm text-text-secondary hidden sm:inline">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-3 py-2 text-sm border border-border rounded-lg focus:border-accent outline-none bg-white"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="status">Status</option>
                  </select>
                </div>
              </div>

              {/* Expandable Filter Options */}
              {showFilters && (
                <div className="pt-3 border-t border-border">
                  <p className="text-sm font-medium text-primary mb-3">Filter by Status</p>
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'new', 'in-progress', 'contacted', 'closed'] as StatusFilter[]).map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={\`px-3 py-1.5 text-sm rounded-full transition-colors \${
                          statusFilter === status
                            ? 'bg-primary text-white'
                            : 'bg-surface text-text-secondary hover:bg-border'
                        }\`}
                      >
                        {status === 'all' ? 'All Queries' : status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Error Message */}
          {error && (
            <AnimatedSection className="mb-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-red-700">{error}</p>
              </div>
            </AnimatedSection>
          )}

          {/* Loading State */}
          {loading && (
            <div className="space-y-4">
              <QueryCardSkeleton />
              <QueryCardSkeleton />
              <QueryCardSkeleton />
            </div>
          )}

          {/* Query Cards */}
          {!loading && filteredAndSortedQueries.length > 0 && (
            <div className="space-y-4">
              {filteredAndSortedQueries.map((query, index) => {
                const statusConfig = getStatusConfig(query.status);
                const StatusIcon = statusConfig.icon;
                
                return (
                  <AnimatedSection key={query._id} delay={index * 0.05}>
                    <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
                      {/* Status Header */}
                      <div className={\`px-4 md:px-6 py-3 border-b \${statusConfig.color} flex items-center justify-between\`}>
                        <div className="flex items-center gap-2">
                          <StatusIcon className="w-4 h-4" />
                          <span className="font-medium text-sm">{statusConfig.label}</span>
                        </div>
                        <span className="text-sm opacity-75">{formatDate(query.createdAt)}</span>
                      </div>

                      {/* Card Content */}
                      <div className="p-4 md:p-6">
                        {/* Info Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-xs text-text-secondary mb-0.5">Submitted By</p>
                              <p className="font-medium text-sm text-primary">{query.name}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                              <Mail className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-xs text-text-secondary mb-0.5">Email</p>
                              <p className="font-medium text-sm text-primary">{query.email}</p>
                            </div>
                          </div>

                          {query.phone && (
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                                <Phone className="w-4 h-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-text-secondary mb-0.5">Phone</p>
                                <p className="font-medium text-sm text-primary">{query.phone}</p>
                              </div>
                            </div>
                          )}

                          {query.practiceArea && (
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                                <Tag className="w-4 h-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-text-secondary mb-0.5">Practice Area</p>
                                <p className="font-medium text-sm text-primary">{query.practiceArea}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Message */}
                        <div className="bg-surface rounded-lg p-4">
                          <p className="text-xs text-text-secondary mb-2 uppercase tracking-wider">Message</p>
                          <p className="text-text-secondary text-sm leading-relaxed">{query.message}</p>
                        </div>

                        {/* Admin Reply */}
                        {query.adminReply && (
                          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                              <p className="text-sm font-medium text-green-800">Response from VLC Team</p>
                            </div>
                            <p className="text-green-700 text-sm leading-relaxed">{query.adminReply}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          )}

          {/* No Results */}
          {!loading && filteredAndSortedQueries.length === 0 && queries.length > 0 && (
            <AnimatedSection className="text-center py-12">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-text-secondary/50" />
              </div>
              <h3 className="font-heading text-lg font-medium text-primary mb-2">No matching queries</h3>
              <p className="text-text-secondary">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                }}
                className="mt-4 text-accent hover:underline text-sm"
              >
                Clear all filters
              </button>
            </AnimatedSection>
          )}
        </div>
      </main>
    </div>
  );
};
