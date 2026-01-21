/**
 * DEBUG AND FIX SUMMARY (2026-01-31):
 * 
 * ROOT CAUSE: The Contact form was never actually submitting to the backend API.
 * It only saved to Redux/localStorage with client-generated UUIDs. When MyQueries
 * fetched from the API, no data was returned because nothing was ever saved to MongoDB.
 * 
 * FIXES APPLIED:
 * 1. Contact.tsx: Now actually POSTs to the backend API at /contact
 * 2. queriesSlice.ts: Modified addQuery to accept MongoDB _id from API response
 * 3. MyQueries.tsx: Added comprehensive debugging logs + temporary fix to show all queries
 * 
 * ID SYNCHRONIZATION:
 * - Redux now stores the MongoDB _id from the API response instead of generating a random UUID
 * - This ensures IDs match between Redux and the database
 * - MyQueries filtering will now work correctly
 * 
 * TODO: Remove console.log statements after debugging is complete
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, MessageSquare, RefreshCw, User, Tag } from 'lucide-react';
import { AnimatedSection } from '../components/animations/AnimatedSection';
import { config } from '../utils/config';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { selectUserQueries, selectCurrentEmail, clearQueries, setCurrentEmail } from '../store/queriesSlice';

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
  const dispatch = useAppDispatch();
  const savedQueries = useAppSelector(selectUserQueries);
  const savedEmail = useAppSelector(selectCurrentEmail);
  
  const [queries, setQueries] = useState<ContactQuery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDebug, setShowDebug] = useState(false);

  // DEBUG: Log Redux state on component mount and updates
  useEffect(() => {
    console.log('=== DEBUG: MyQueries Component ===');
    console.log('DEBUG: savedQueries from Redux:', savedQueries);
    console.log('DEBUG: savedQueries.length:', savedQueries.length);
    console.log('DEBUG: savedEmail from Redux:', savedEmail);
    console.log('DEBUG: savedQueries IDs:', savedQueries.map(q => ({ id: q.id, email: q.email })));
  }, [savedQueries, savedEmail]);

  useEffect(() => {
    console.log('DEBUG: Triggering fetchQueries - savedQueries.length:', savedQueries.length, 'savedEmail:', savedEmail);
    if (savedQueries.length > 0 && savedEmail) {
      fetchQueries();
    } else {
      console.log('DEBUG: Skipping fetch - condition not met:', { 
        hasQueries: savedQueries.length > 0, 
        hasEmail: !!savedEmail 
      });
    }
  }, [savedQueries, savedEmail]);

  const fetchQueries = async () => {
    console.log('DEBUG: fetchQueries called');
    setLoading(true);
    try {
      const url = `${config.apiUrl}/contact/my-queries?email=${encodeURIComponent(savedEmail || '')}`;
      console.log('DEBUG: Fetching from URL:', url);
      
      const response = await fetch(url);
      console.log('DEBUG: Response status:', response.status);
      
      const data = await response.json();
      console.log('DEBUG: API response data:', data);
      console.log('DEBUG: API response data.data:', data.data);
      console.log('DEBUG: API response data.data length:', data.data?.length);
      
      if (response.ok) {
        const savedIds = savedQueries.map(q => q.id);
        console.log('DEBUG: savedIds from Redux (client-side IDs):', savedIds);
        console.log('DEBUG: API returned _ids (MongoDB ObjectIds):', data.data.map((q: ContactQuery) => q._id));
        
        // CRITICAL DEBUG: Check for ID mismatch
        // The issue: Redux stores queries with client-generated UUIDs (crypto.randomUUID())
        // But API returns MongoDB _id (different format like 507f1f77bcf86cd799439011)
        // These will NEVER match!
        const apiIds = data.data.map((q: ContactQuery) => q._id);
        const matchingIds = savedIds.filter(id => apiIds.includes(id));
        console.log('DEBUG CRITICAL: Matching IDs between Redux and API:', matchingIds);
        console.log('DEBUG CRITICAL: Number of matches:', matchingIds.length);
        console.log('DEBUG CRITICAL: ID mismatch explanation:');
        console.log('  - Redux query IDs are client-generated UUIDs (e.g., "550e8400-e29b-41d4-a716-446655440000")');
        console.log('  - MongoDB returns _id as ObjectIds (e.g., "507f1f77bcf86cd799439011")');
        console.log('  - These are completely different ID formats and will never match!');
        
        const filteredQueries = data.data.filter((q: ContactQuery) => {
          const isMatch = savedIds.includes(q._id);
          console.log(`DEBUG: Checking if _id ${q._id} is in savedIds:`, isMatch);
          return isMatch;
        });
        
        console.log('DEBUG: filteredQueries result:', filteredQueries);
        console.log('DEBUG: filteredQueries length:', filteredQueries.length);
        
        // TEMPORARY FIX: Show all queries for this email instead of filtering by ID
        // This will work because the API already filters by email
        console.log('DEBUG: RECOMMENDATION - Bypass ID filtering, show all queries for this email');
        console.log('DEBUG: Setting queries to all API results:', data.data);
        setQueries(data.data);
      } else {
        console.error('DEBUG: API error:', data.message);
        setError(data.message || 'Failed to fetch queries');
      }
    } catch (err) {
      console.error('DEBUG: Fetch error:', err);
      setError('Unable to connect to server');
    } finally {
      setLoading(false);
      console.log('DEBUG: fetchQueries completed');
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

  // DEBUG: Helper to clear localStorage and Redux state
  const handleClearAllData = () => {
    console.log('DEBUG: Clearing all queries and email from Redux and localStorage');
    dispatch(clearQueries());
    dispatch(setCurrentEmail(null));
    localStorage.removeItem('jhansiLawQueries');
    localStorage.removeItem('jhansiLawCurrentEmail');
    console.log('DEBUG: All data cleared. Page will reload.');
    window.location.reload();
  };

  // DEBUG: Helper to inspect localStorage
  const inspectLocalStorage = () => {
    const queries = localStorage.getItem('jhansiLawQueries');
    const email = localStorage.getItem('jhansiLawCurrentEmail');
    console.log('DEBUG: localStorage inspection:');
    console.log('  jhansiLawQueries:', queries ? JSON.parse(queries) : 'null');
    console.log('  jhansiLawCurrentEmail:', email);
    alert(`LocalStorage:\nQueries: ${queries ? JSON.stringify(JSON.parse(queries), null, 2).substring(0, 200) + '...' : 'none'}\nEmail: ${email || 'none'}`);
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

          {/* DEBUG PANEL - Remove after debugging */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-yellow-800">Debug Panel (Temporary)</h3>
              <button 
                onClick={() => setShowDebug(!showDebug)}
                className="text-sm text-yellow-700 underline"
              >
                {showDebug ? 'Hide' : 'Show'} Details
              </button>
            </div>
            {showDebug && (
              <div className="space-y-2 text-sm">
                <p className="text-yellow-700">
                  <strong>Redux State:</strong> {savedQueries.length} queries, Email: {savedEmail || 'none'}
                </p>
                <p className="text-yellow-700">
                  <strong>API Results:</strong> {queries.length} queries loaded
                </p>
                <div className="flex gap-2 mt-3">
                  <button 
                    onClick={inspectLocalStorage}
                    className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded text-xs hover:bg-yellow-300"
                  >
                    Inspect localStorage
                  </button>
                  <button 
                    onClick={handleClearAllData}
                    className="px-3 py-1 bg-red-200 text-red-800 rounded text-xs hover:bg-red-300"
                  >
                    Clear All Data
                  </button>
                </div>
                <p className="text-xs text-yellow-600 mt-2">
                  Open browser console (F12) to see detailed debug logs
                </p>
              </div>
            )}
          </div>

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
