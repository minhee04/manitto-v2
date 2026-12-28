import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRooms } from '../hooks/useRooms';

import Card from '../components/Card';
import Input from '../components/Input';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function RoomList() {
  const { rooms, loading, error, reload } = useRooms();
  const [search, setSearch] = useState('');

  const filteredRooms = useMemo(() => {
    return rooms.filter(room =>
      room.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [rooms, search]);

  if (loading) return <Loading />;

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  return (
    <section>
      <h1>마니또 방 목록</h1>

      <Input
        label="방 검색"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <p>총 {filteredRooms.length}개의 방</p>

      {filteredRooms.length === 0 ? (
        <EmptyState message="표시할 방이 없습니다." />
      ) : (
        filteredRooms.map(room => (
          <Card key={room.id} title={room.name}>
            <p>{room.description}</p>
            <p>최대 {room.max_members}명</p>
            <Link to={`/rooms/${room.id}`}>
              상세 보기
            </Link>
          </Card>
        ))
      )}

      <Link to="/rooms/new">새 방 만들기</Link>
    </section>
  );
}