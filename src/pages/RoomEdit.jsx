import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useRoomDetail } from '../hooks/useRoomDetail';

import RoomForm from '../components/RoomForm';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function RoomEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { room, loading, error, reload } = useRoomDetail(id);

  async function updateRoom(values) {
    const { error } = await supabase
      .from('rooms')
      .update(values)
      .eq('id', id)
      .select('id')
      .single();

    if (error) throw error;

    navigate(`/rooms/${id}`);
  }

  if (loading) return <Loading />;

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  if (!room) {
    return <EmptyState message="방을 찾을 수 없습니다." />;
  }

  return (
    <section>
      <h1>방 정보 수정</h1>

      <RoomForm
        key={room.id}
        initialValues={room}
        onSubmit={updateRoom}
      />
    </section>
  );
}