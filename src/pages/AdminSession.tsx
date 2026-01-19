import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import { Monitor, Smartphone, Tablet, Trash2, RefreshCw, AlertCircle, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface ActiveSession {
  id: string;
  user_id: string;
  device_info: string;
  ip_address: string;
  browser: string;
  os: string;
  created_at: string;
  last_seen: string;
  expires_at: string;
  is_active: boolean;
  user_email?: string;
  user_name?: string;
  user_role?: string;
}

export default function AdminSessions() {
  const { profile } = useAuth();
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Only admins can access this
  if (profile?.role !== 'admin') {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-red-900">Access Denied</h3>
            <p className="text-red-700">You don't have permission to view this page.</p>
          </div>
        </div>
      </div>
    );
  }

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all active sessions with user info
      const { data, error: fetchError } = await supabase
        .from('active_sessions')
        .select(`
          *,
          user_profiles!inner(email, name, role)
        `)
        .order('last_seen', { ascending: false });

      if (fetchError) throw fetchError;

      // Format the data
      const formattedSessions = data.map((session: any) => ({
        ...session,
        user_email: session.user_profiles?.email,
        user_name: session.user_profiles?.name,
        user_role: session.user_profiles?.role,
      }));

      setSessions(formattedSessions);
    } catch (err: any) {
      console.error('Error fetching sessions:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const killSession = async (sessionId: string) => {
    if (!confirm('Are you sure you want to terminate this session? The user will be logged out immediately.')) {
      return;
    }

    try {
      setActionLoading(sessionId);

      const { error: deleteError } = await supabase
        .from('active_sessions')
        .delete()
        .eq('id', sessionId);

      if (deleteError) throw deleteError;

      // Refresh sessions list
      await fetchSessions();
    } catch (err: any) {
      console.error('Error killing session:', err);
      alert(`Error: ${err.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  const toggleSessionStatus = async (sessionId: string, currentStatus: boolean) => {
    try {
      setActionLoading(sessionId);

      const { error: updateError } = await supabase
        .from('active_sessions')
        .update({ is_active: !currentStatus })
        .eq('id', sessionId);

      if (updateError) throw updateError;

      // Refresh sessions list
      await fetchSessions();
    } catch (err: any) {
      console.error('Error toggling session:', err);
      alert(`Error: ${err.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const getDeviceIcon = (deviceInfo: string) => {
    const lower = deviceInfo.toLowerCase();
    if (lower.includes('android') || lower.includes('ios')) {
      return <Smartphone className="w-5 h-5" />;
    }
    if (lower.includes('tablet') || lower.includes('ipad')) {
      return <Tablet className="w-5 h-5" />;
    }
    return <Monitor className="w-5 h-5" />;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center h-64">
          <div className="w-12 h-12 border-4 border-[#00843D] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Active Sessions</h1>
            <p className="text-gray-600 mt-2">Monitor and manage user login sessions across all devices</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchSessions}
            className="flex items-center gap-2 px-4 py-2 bg-[#00843D] text-white rounded-lg hover:bg-[#00662F] transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Sessions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {sessions.filter(s => s.is_active).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <X className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Inactive Sessions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {sessions.filter(s => !s.is_active).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Monitor className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{sessions.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Sessions List */}
        <div className="space-y-4">
          {sessions.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <Monitor className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No active sessions found</p>
            </div>
          ) : (
            sessions.map((session) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Device Icon */}
                    <div className={`p-3 rounded-lg ${session.is_active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      {getDeviceIcon(session.device_info)}
                    </div>

                    {/* Session Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {session.user_name || 'Unknown User'}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${session.user_role === 'admin' ? 'bg-[#00843D]/10 text-[#00843D]' :
                            session.user_role === 'teacher' ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700'
                          }`}>
                          {session.user_role}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${session.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                          {session.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 mb-4">{session.user_email}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Device</p>
                          <p className="text-gray-900 font-medium">{session.browser}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">OS</p>
                          <p className="text-gray-900 font-medium">{session.os}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">IP Address</p>
                          <p className="text-gray-900 font-medium">{session.ip_address || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Last Seen</p>
                          <p className="text-gray-900 font-medium">{formatDate(session.last_seen)}</p>
                        </div>
                      </div>

                      <div className="mt-3 text-xs text-gray-500">
                        Created: {new Date(session.created_at).toLocaleString()} •
                        Expires: {new Date(session.expires_at).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 ml-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleSessionStatus(session.id, session.is_active)}
                      disabled={actionLoading === session.id}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${session.is_active
                          ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                        } disabled:opacity-50`}
                    >
                      {actionLoading === session.id ? (
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        session.is_active ? 'Disable' : 'Enable'
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => killSession(session.id)}
                      disabled={actionLoading === session.id}
                      className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-colors disabled:opacity-50"
                      title="Terminate Session"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}