import {
  Navigate,
  Outlet,
  useLocation
} from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import Loading from './Loading';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loading message="사용자 확인 중..." />;
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{
          from: location.pathname + location.search
        }}
      />
    );
  }

  return <Outlet />;
}