import { useState } from 'react';
import { supabase } from '../lib/supabase';
import Button from '../components/Button';

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    setLoading(true);
    setError('');

    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (sessionData.session) {
        setUser(sessionData.session.user);
        return;
      }

      const { data, error } =
        await supabase.auth.signInAnonymously();

      if (error) throw error;

      setUser(data.user);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>마니또</h1>
      <p>소중한 사람들과 함께하는 비밀 친구</p>

      <Button onClick={handleLogin} disabled={loading}>
        {loading ? '접속 중...' : '시작하기'}
      </Button>

      {user && <p>접속 성공!</p>}
      {error && <p>{error}</p>}
    </section>
  );
}