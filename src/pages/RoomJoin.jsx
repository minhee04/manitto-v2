import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

import Input from '../components/Input';
import Button from '../components/Button';
import ErrorState from '../components/ErrorState';

export default function RoomJoin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [inviteCode, setInviteCode] = useState(
    searchParams.get('code') || ''
  );
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [joining, setJoining] = useState(false);

  async function handleJoin(e) {
    e.preventDefault();
    setError('');

    if (!inviteCode.trim() || !nickname.trim()) {
      setError('초대 코드와 닉네임을 입력해 주세요.');
      return;
    }

    if (nickname.trim().length > 30) {
      setError('닉네임은 30자 이하로 입력해 주세요.');
      return;
    }

    setJoining(true);

    try {
      const { data, error } = await supabase.rpc('join_room', {
        p_invite_code: inviteCode.trim(),
        p_nickname: nickname.trim()
      });

      if (error) throw error;

      navigate(`/rooms/${data}`);
    } catch (error) {
      setError(error.message);
    } finally {
      setJoining(false);
    }
  }

  return (
    <section>
      <h1>마니또 참여하기</h1>

      <form onSubmit={handleJoin}>
        <Input
          label="초대 코드"
          value={inviteCode}
          onChange={e => setInviteCode(e.target.value)}
        />

        <Input
          label="닉네임"
          value={nickname}
          onChange={e => setNickname(e.target.value)}
        />

        {error && <ErrorState message={error} />}

        <Button type="submit" disabled={joining}>
          {joining ? '참여 중...' : '참여하기'}
        </Button>
      </form>
    </section>
  );
}