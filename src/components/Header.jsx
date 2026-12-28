import { NavLink } from 'react-router-dom';

export default function Header({ title }) {
  return (
    <header>
      <h2>{title}</h2>

      <nav>
        <NavLink to="/">홈</NavLink>
        <NavLink to="/rooms">방 목록</NavLink>
        <NavLink to="/rooms/new">방 만들기</NavLink>
      </nav>
    </header>
  );
}