import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useRoomDetail } from '../hooks/useRoomDetail';
import { useAuth } from '../hooks/useAuth';

import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import RoomMembers from '../components/RoomMembers';

import RoomReveal from '../components/RoomReveal';
import InviteShare from '../components/InviteShare';

export default function RoomDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const { room, loading, error, reload } = useRoomDetail(id);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function deleteRoom() {
    if (!window.confirm('정말 이 방을 삭제하시겠습니까?')) {
      return;
    }

    setDeleting(true);
    setDeleteError('');

    try {
      const { error } = await supabase
        .from('rooms')
        .delete()
        .eq('id', id)
        .select('id')
        .single();

      if (error) throw error;

      navigate('/rooms');
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <Loading />;

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  if (!room) {
    return <EmptyState message="방을 찾을 수 없습니다." />;
  }

  const isOwner = user?.id === room.owner_id;

  const statusLabels = {
    waiting: '참여 대기 중',
    active: '마니또 진행 중',
    revealed: '마니또 공개 완료'
  };

  return (
    <section>
      <h1>{room.name}</h1>

      <p>방 설명: {room.description || '없음'}</p>
      {room.status === 'waiting' && (
        <InviteShare code={room.invite_code} />
      )}
      <p>최대 참여 인원: {room.max_members}명</p>
      <p>진행 상태: {statusLabels[room.status]}</p>
      <p>공개일: {room.reveal_date || '미정'}</p>

      <RoomMembers
        key={room.id}
        room={room}
        onDrawComplete={reload}
       />

       <RoomReveal
        key={room.id}
        room={room}
        onRevealComplete={reload}
        />

      <div className="room-actions">
        <Link className="quiet-link" to="/rooms">
            ← 목록
        </Link>

        {isOwner && (
            <div className="room-actions-right">
            <Link
                className="quiet-link"
                to={`/rooms/${id}/edit`}
            >
                방 수정
            </Link>

            <Button
                variant="danger"
                onClick={deleteRoom}
                disabled={deleting}
            >
                {deleting ? '삭제 중...' : '방 삭제'}
            </Button>
            </div>
        )}
        </div>

        {deleteError && <ErrorState message={deleteError} />}

    </section>
  );
}