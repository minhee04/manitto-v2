import Button from './Button';

export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert">
      <p>{message}</p>
      {onRetry && (
        <Button onClick={onRetry}>다시 시도</Button>
      )}
    </div>
  );
}