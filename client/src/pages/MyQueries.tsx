import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, MessageSquare, RefreshCw, User, Tag } from 'lucide-react';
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

export const MyQueries: React.FC = () => {
  const navigate = useNavigate();
  const savedQueries = useAppSelector(selectUserQueries);
  const savedEmail = useAppSelector(selectCurrentEmail);
  
  const [queries, setQueries] = useState<ContactQuery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (savedQueries.length > 0 && savedEmail) {
      fetchQueries();
    }
  }, [savedQueries, savedEmail]);

  const fetchQueries = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${config.apiUrl}/contact/my-queries?email=${encodeURIComponent(savedEmail || '')}`);
      const data = await response.json();
      
      if (response.ok) {
        const savedIds = savedQueries.map(q => q.id);
        const filteredQueries = data.data.filter((q: ContactQuery) => savedIds.includes(q._id));
        setQueries(filteredQueries);
      } else {
        setError(data.message || 'Failed to fetch queries');
      }
    } catch (err) {
      setError('Unable to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'contacted': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (savedQueries.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center p-8">
          <MessageSquare className="w-16 h-16 text-border mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-semibold text-primary mb-2">No Queries Found</h2>
          <p className="text-text-secondary mb-6">You haven't submitted any consultation requests yet.</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-text-secondary hover:text-primary">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <h1 className="font-heading text-xl font-semibold text-primary">My Queries</h1>
            <div className="w-24" />
          </div>
        </div>
      </header>

      <main className="section-padding">
        <div className="container-narrow">
          <AnimatedSection className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-primary">Your Consultation Requests</h2>
                <p className="text-text-secondary mt-1">Email: {savedEmail}</p>
              </div>
              <button
                onClick={fetchQueries}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </AnimatedSection>

          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="space-y-6">
            {queries.map((query) => (
              <div key={query._id} className="bg-white rounded-xl border border-border overflow-hidden">
                <div className={`px-6 py-3 border-b ${getStatusColor(query.status)}`}>
                  <span className="font-medium text-sm">Status: {query.status.replace('-', ' ').toUpperCase()}</span>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-text-secondary">Submitted By</p>
                        <p className="font-medium">{query.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-text-secondary">Submitted On</p>
                        <p className="font-medium">{formatDate(query.createdAt)}</p>
                      </div>
                    </div>
                    {query.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-text-secondary">Phone</p>
                          <p className="font-medium">{query.phone}</p>
                        </div>
                      </div>
                    )}
                    {query.practiceArea && (
                      <div className="flex items-center gap-3">
                        <Tag className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-xs text-text-secondary">Practice Area</p>
                          <p className="font-medium">{query.practiceArea}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="bg-surface rounded-lg p-4">
                    <p className="text-xs text-text-secondary mb-2">Message:</p>
                    <p className="text-text-secondary">{query.message}</p>
                  </div>
                  {query.adminReply && (
                    <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-xs text-green-700 font-medium mb-1">Response from VLC Team:</p>
                      <p className="text-green-800">{query.adminReply}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
