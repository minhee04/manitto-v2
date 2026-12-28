import { useState } from 'react';
import Button from './Button';

export default function InviteShare({ code }) {
  const [message, setMessage] = useState('');

  const inviteLink =
    `${window.location.origin}/rooms/join?code=${encodeURIComponent(code)}`;

  async function handleCopy(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`${label} 복사 완료!`);
    } catch {
      setMessage('자동 복사에 실패했습니다. 직접 복사해 주세요.');
    }
  }

  return (
    <section className="invite-share">
      <h2>친구 초대하기</h2>

      <p className="invite-code">{code}</p>

      <Button onClick={() => handleCopy(code, '초대 코드')}>
        코드 복사
      </Button>

      <Button onClick={() => handleCopy(inviteLink, '초대 링크')}>
        초대 링크 복사
      </Button>

      <input
        aria-label="초대 링크"
        value={inviteLink}
        readOnly
        onFocus={e => e.target.select()}
      />

      {message && <p aria-live="polite">{message}</p>}
    </section>
  );
}