import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function RoomCard({ room, isOwner }) {
  return (
    <article className="room-card">
      <Link
        className="room-card-link"
        to={`/rooms/${room.id}`}
      >
        <div className="room-card-top">
          <span>
            {isOwner ? '내가 만든 방' : '참여한 방'}
          </span>

          <StatusBadge status={room.status} />
        </div>

        <h2>{room.name}</h2>

        {room.description && (
          <p>{room.description}</p>
        )}

        <div className="room-card-bottom">
          <span>최대 {room.max_members}명</span>
          <span>→</span>
        </div>
      </Link>
    </article>
  );
}