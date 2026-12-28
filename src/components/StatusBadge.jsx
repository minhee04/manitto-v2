export default function StatusBadge({ status }) {
  const labels = {
    waiting: '참여 대기',
    active: '진행 중',
    revealed: '공개 완료'
  };

  return (
    <span className={`status-badge status-${status}`}>
      {labels[status] || '알 수 없음'}
    </span>
  );
}