import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loading from './Loading';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading message="사용자 확인 중..." />;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}