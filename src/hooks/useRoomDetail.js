import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useRoomDetail(id) {
  const [result, setResult] = useState(null);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let canceled = false;

    async function fetchRoom() {
      try {
        const { data, error } = await supabase
          .from('rooms')
          .select('*')
          .eq('id', id)
          .maybeSingle();

        if (error) throw error;

        if (!canceled) {
          setResult({ id, requestId, room: data, error: '' });
        }
      } catch (error) {
        if (!canceled) {
          setResult({
            id,
            requestId,
            room: null,
            error: error.message
          });
        }
      }
    }

    fetchRoom();

    return () => {
      canceled = true;
    };
  }, [id, requestId]);

  const loading =
    result?.id !== id || result?.requestId !== requestId;

  return {
    room: loading ? null : result.room,
    error: loading ? '' : result.error,
    loading,
    reload: () => setRequestId(prev => prev + 1)
  };
}