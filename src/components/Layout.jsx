import Header from './Header';
import { useAuth } from '../hooks/useAuth';

export default function Layout({ children }) {
  const { user } = useAuth();

  return (
    <>
      <Header
        title="Manitto"
        isAuthenticated={Boolean(user)}
      />

      <main>{children}</main>
    </>
  );
}