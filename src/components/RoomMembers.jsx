import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

import Button from './Button';
import Loading from './Loading';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';

export default function RoomMembers({ room, onDrawComplete }) {
  const { user } = useAuth();

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const [drawError, setDrawError] = useState('');

  useEffect(() => {
    let canceled = false;

    async function fetchMembers() {
      try {
        const { data, error } = await supabase.rpc(
          'get_room_members',
          { p_room_id: room.id }
        );

        if (error) throw error;

        if (!canceled) setMembers(data);
      } catch (error) {
        if (!canceled) setError(error.message);
      } finally {
        if (!canceled) setLoading(false);
      }
    }

    fetchMembers();

    return () => {
      canceled = true;
    };
  }, [room.id, requestId]);

  function reload() {
    setLoading(true);
    setError('');
    setRequestId(prev => prev + 1);
  }

  async function handleDraw() {
    if (!window.confirm('마니또 추첨을 시작하시겠습니까?')) {
      return;
    }

    setDrawing(true);
    setDrawError('');

    try {
      const { error } = await supabase.rpc(
        'draw_manitto',
        { p_room_id: room.id }
      );

      if (error) throw error;

      onDrawComplete();
    } catch (error) {
      setDrawError(error.message);
    } finally {
      setDrawing(false);
    }
  }

  if (loading) return <Loading />;

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  const isOwner = user?.id === room.owner_id;

const isMember = members.some(
  member => member.user_id === user?.id
);

function getPriority(member) {
  if (member.user_id === user?.id) return 0;
  if (member.user_id === room.owner_id) return 1;
  return 2;
}

const sortedMembers = [...members].sort(
  (a, b) => getPriority(a) - getPriority(b)
);

return (
  <section className="members-panel">
    <div className="members-heading">
      <div>
        <h2>참여자</h2>
        <p>{members.length} / {room.max_members}명 참여 중</p>
      </div>

      <Button onClick={reload} variant="text">
        ↻ 새로고침
      </Button>
    </div>

    {members.length === 0 ? (
      <EmptyState message="아직 참여자가 없습니다." />
    ) : (
      <ul className="member-list">
        {sortedMembers.map(member => (
          <li key={member.user_id}>
            <span className="member-avatar">
              {Array.from(member.nickname)[0]}
            </span>

            <strong>{member.nickname}</strong>

            <span className="member-role">
              {member.user_id === user?.id && '나 '}
              {member.user_id === room.owner_id && '방장'}
            </span>
          </li>
        ))}
      </ul>
    )}

    {!isMember && room.status === 'waiting' && (
      <Link to={`/rooms/join?code=${room.invite_code}`}>
        이 방에 참여하기
      </Link>
    )}

    {isOwner && room.status === 'waiting' && (
      <div className="draw-actions">
        <Button
          onClick={handleDraw}
          disabled={drawing || members.length < 3}
        >
          {drawing ? '추첨 중...' : '마니또 추첨하기'}
        </Button>

        {members.length < 3 && (
          <p>3명 이상 참여하면 추첨할 수 있어요.</p>
        )}
      </div>
    )}

    {isMember && room.status !== 'waiting' && (
      <Link
        className="result-link"
        to={`/rooms/${room.id}/result`}
      >
        나의 마니또 확인하기
      </Link>
    )}

    {drawError && <ErrorState message={drawError} />}
  </section>
);
}