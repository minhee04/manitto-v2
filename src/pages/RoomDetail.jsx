import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Button from '../components/Button';

import { useRoomDetail } from '../hooks/useRoomDetail';

import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function RoomDetail() {
  const { id } = useParams();
  const { room, loading, error, reload } = useRoomDetail(id);

  const navigate = useNavigate();

const [deleting, setDeleting] = useState(false);
const [deleteError, setDeleteError] = useState('');

async function deleteRoom() {
  const confirmed = window.confirm(
    '정말 이 방을 삭제하시겠습니까?'
  );

  if (!confirmed) return;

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

  const statusLabels = {
    waiting: '참여 대기 중',
    active: '마니또 진행 중',
    revealed: '마니또 공개 완료'
  };

  return (
    <section>
      <h1>{room.name}</h1>

      <p>방 설명: {room.description || '없음'}</p>
      <p>초대 코드: {room.invite_code}</p>
      <p>최대 참여 인원: {room.max_members}명</p>
      <p>진행 상태: {statusLabels[room.status]}</p>
      <p>공개일: {room.reveal_date || '미정'}</p>

      <Link to={`/rooms/${id}/edit`}>방 수정</Link>
      <Link to="/rooms">목록으로 돌아가기</Link>
      <Button onClick={deleteRoom} disabled={deleting}>
        {deleting ? '삭제 중...' : '방 삭제'}
      </Button>

      {deleteError && <ErrorState message={deleteError} />}
    </section>
  );
}