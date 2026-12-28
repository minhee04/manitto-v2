import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import RoomForm from '../components/RoomForm';

export default function RoomCreate() {
  const navigate = useNavigate();

  async function createRoom(values) {
    const { data, error } = await supabase
      .from('rooms')
      .insert(values)
      .select('id')
      .single();

    if (error) throw error;

    navigate(`/rooms/${data.id}`);
  }

  return (
    <section>
      <h1>마니또 방 만들기</h1>
      <RoomForm onSubmit={createRoom} />
    </section>
  );
}