import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let canceled = false;

    async function fetchRooms() {
      try {
        const { data, error } = await supabase
          .from('rooms')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (!canceled) setRooms(data);
      } catch (error) {
        if (!canceled) setError(error.message);
      } finally {
        if (!canceled) setLoading(false);
      }
    }

    fetchRooms();

    return () => {
      canceled = true;
    };
  }, [requestId]);

  function reload() {
    setLoading(true);
    setError('');
    setRequestId(prev => prev + 1);
  }

  return { rooms, loading, error, reload };
}