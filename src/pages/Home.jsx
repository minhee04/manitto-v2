import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';

import Button from '../components/Button';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function Home() {
  const { user, loading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();

  async function handleLogin() {
    setSubmitting(true);
    setError('');

    try {
      const { error } = await supabase.auth.signInAnonymously();

      if (error) throw error;
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loading />;

  if (user) {
    const from = location.state?.from;

    const destination =
        typeof from === 'string' && from.startsWith('/rooms/')
        ? from
        : '/rooms';

    return <Navigate to={destination} replace />;
  }

  return (
    <section className="home-page">
      <h1>당신의 비밀 친구</h1>
      <p>소중한 사람들과 함께하는 작은 설렘</p>

      <Button onClick={handleLogin} disabled={submitting}>
        {submitting ? '접속 중...' : '시작하기'}
      </Button>

      {error && <ErrorState message={error} />}
    </section>
  );
}