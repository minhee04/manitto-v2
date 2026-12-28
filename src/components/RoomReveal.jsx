import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';

import Button from './Button';
import Loading from './Loading';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';

export default function RoomReveal({ room, onRevealComplete }) {
  const { user } = useAuth();

  const [revealing, setRevealing] = useState(false);
  const [revealError, setRevealError] = useState('');
  const [result, setResult] = useState(null);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    if (room.status !== 'revealed') return;

    let canceled = false;

    async function fetchResults() {
      try {
        const { data, error } = await supabase.rpc(
          'get_revealed_assignments',
          { p_room_id: room.id }
        );

        if (error) throw error;

        if (!canceled) {
          setResult({ requestId, data, error: '' });
        }
      } catch (error) {
        if (!canceled) {
          setResult({
            requestId,
            data: [],
            error: error.message
          });
        }
      }
    }

    fetchResults();

    return () => {
      canceled = true;
    };
  }, [room.id, room.status, requestId]);

  async function handleReveal() {
    if (!window.confirm('모든 마니또 결과를 공개하시겠습니까?')) {
      return;
    }

    setRevealing(true);
    setRevealError('');

    try {
      const { error } = await supabase.rpc(
        'reveal_manitto',
        { p_room_id: room.id }
      );

      if (error) throw error;

      onRevealComplete();
    } catch (error) {
      setRevealError(error.message);
    } finally {
      setRevealing(false);
    }
  }

  if (room.status === 'waiting') return null;

  if (room.status === 'active') {
    if (user?.id !== room.owner_id) return null;

    return (
      <section>
        <Button onClick={handleReveal} disabled={revealing}>
          {revealing ? '공개 중...' : '마니또 공개하기'}
        </Button>

        {revealError && (
          <ErrorState message={revealError} />
        )}
      </section>
    );
  }

  if (!result || result.requestId !== requestId) {
    return <Loading />;
  }

  if (result.error) {
    return (
      <ErrorState
        message={result.error}
        onRetry={() => setRequestId(prev => prev + 1)}
      />
    );
  }

  return (
    <section>
      <h2>마니또 전체 결과</h2>

      {result.data.length === 0 ? (
        <EmptyState message="표시할 결과가 없습니다." />
      ) : (
        <ul>
          {result.data.map((item, index) => (
            <li key={index}>
              {item.giver_nickname} → {item.receiver_nickname}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}