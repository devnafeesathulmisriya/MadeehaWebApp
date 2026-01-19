import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export function useClassSessionStatus(batchId: string) {
  const [isLive, setIsLive] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!batchId) return;

    const checkSession = async () => {
      const { data } = await supabase
        .from('class_sessions')
        .select('id, is_active')
        .eq('batch_id', batchId)
        .eq('is_active', true)
        .single();

      setIsLive(!!data);
      setSessionId(data?.id || null);
      setLoading(false);
    };

    checkSession();

    // Subscribe to realtime changes
    const channel = supabase
      .channel(`class-status-${batchId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'class_sessions',
          filter: `batch_id=eq.${batchId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT' && payload.new.is_active) {
            setIsLive(true);
            setSessionId(payload.new.id);
          } else if (payload.eventType === 'UPDATE') {
            setIsLive(payload.new.is_active);
            setSessionId(payload.new.is_active ? payload.new.id : null);
          } else if (payload.eventType === 'DELETE') {
            setIsLive(false);
            setSessionId(null);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [batchId]);

  return { isLive, sessionId, loading };
}
