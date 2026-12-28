import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRooms } from '../hooks/useRooms';
import { useAuth } from '../hooks/useAuth';

import RoomCard from '../components/RoomCard';
import Input from '../components/Input';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function RoomList() {
  const { rooms, loading, error, reload } = useRooms();
  const { user } = useAuth();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const userId = user?.id;

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      const matchesSearch = room.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const isOwner = room.owner_id === userId;

      const matchesFilter =
        filter === 'all' ||
        (filter === 'owned' && isOwner) ||
        (filter === 'joined' && !isOwner);

      return matchesSearch && matchesFilter;
    });
  }, [rooms, search, filter, userId]);

  if (loading) return <Loading />;

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  return (
    <section>
      <div className="room-list-heading">
        <h1>내 마니또 방</h1>

        <Link
          className="create-room-link"
          to="/rooms/new"
        >
          + 방 만들기
        </Link>
      </div>

      <Input
        label="방 이름 검색"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="filter-tabs">
        {[
          { value: 'all', label: '전체' },
          { value: 'owned', label: '내가 만든 방' },
          { value: 'joined', label: '참여한 방' }
        ].map(tab => (
          <button
            key={tab.value}
            type="button"
            className={
              `filter-tab ${filter === tab.value ? 'active' : ''}`
            }
            aria-pressed={filter === tab.value}
            onClick={() => setFilter(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredRooms.length === 0 ? (
        <EmptyState message="표시할 방이 없습니다." />
      ) : (
        <div className="room-grid">
          {filteredRooms.map(room => (
            <RoomCard
              key={room.id}
              room={room}
              isOwner={room.owner_id === userId}
            />
          ))}
        </div>
      )}
    </section>
  );
}