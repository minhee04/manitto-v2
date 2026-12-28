import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

import Card from '../components/Card';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function RoomResult() {
  const { id } = useParams();

  const [result, setResult] = useState(null);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let canceled = false;

    async function fetchResult() {
      try {
        const { data, error } = await supabase.rpc(
          'get_my_assignment',
          { p_room_id: id }
        );

        if (error) throw error;

        if (!canceled) {
          setResult({ id, requestId, nickname: data, error: '' });
        }
      } catch (error) {
        if (!canceled) {
          setResult({
            id,
            requestId,
            nickname: null,
            error: error.message
          });
        }
      }
    }

    fetchResult();

    return () => {
      canceled = true;
    };
  }, [id, requestId]);

  const loading =
    result?.id !== id || result?.requestId !== requestId;

  if (loading) return <Loading />;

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
      <h1>나의 마니또</h1>

      {result.nickname ? (
        <Card title="당신의 비밀 친구는...">
          <h2>{result.nickname}</h2>
          <p>정체를 들키지 않도록 조심하세요!</p>
        </Card>
      ) : (
        <EmptyState message="아직 배정된 마니또가 없습니다." />
      )}

      <Link to={`/rooms/${id}`}>방으로 돌아가기</Link>
    </section>
  );
}