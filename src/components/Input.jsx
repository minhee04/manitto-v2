export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  error
}) {
  return (
    <label>
      {label}
      <input
        type={type}
        value={value}
        onChange={onChange}
      />
      {error && <span>{error}</span>}
    </label>
  );
}