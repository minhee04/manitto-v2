import { NavLink } from 'react-router-dom';

export default function Header({ title, isAuthenticated }) {
  return (
    <header>
      <h2>
        <NavLink to={isAuthenticated ? '/rooms' : '/'}>
          {title}.
        </NavLink>
      </h2>

      {isAuthenticated && (
        <nav>
          <NavLink to="/rooms" end>내 방</NavLink>
          <NavLink to="/rooms/new">방 만들기</NavLink>
          <NavLink to="/rooms/join">방 참여</NavLink>
        </nav>
      )}
    </header>
  );
}