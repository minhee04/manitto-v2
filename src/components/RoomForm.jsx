import { useState } from 'react';
import Input from './Input';
import Button from './Button';
import ErrorState from './ErrorState';

export default function RoomForm({
  initialValues = {},
  onSubmit
}) {
  const [form, setForm] = useState({
    name: initialValues.name ?? '',
    description: initialValues.description ?? '',
    max_members: initialValues.max_members ?? 10,
    reveal_date: initialValues.reveal_date ?? ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleChange(key, value) {
    setForm(prev => ({
      ...prev,
      [key]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = '방 이름을 입력해 주세요.';
    }

    const maxMembers = Number(form.max_members);

    if (
      !Number.isInteger(maxMembers) ||
      maxMembers < 3 ||
      maxMembers > 50
    ) {
      newErrors.max_members = '3~50명으로 설정해 주세요.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setError('');

    try {
      await onSubmit({
        name: form.name.trim(),
        description: form.description.trim(),
        max_members: maxMembers,
        reveal_date: form.reveal_date || null
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input
        label="방 이름"
        value={form.name}
        onChange={e => handleChange('name', e.target.value)}
        error={errors.name}
      />

      <Input
        label="방 설명"
        value={form.description}
        onChange={e => handleChange('description', e.target.value)}
      />

      <Input
        label="최대 참여 인원"
        type="number"
        value={form.max_members}
        onChange={e => handleChange('max_members', e.target.value)}
        error={errors.max_members}
      />

      <Input
        label="마니또 공개일"
        type="date"
        value={form.reveal_date}
        onChange={e => handleChange('reveal_date', e.target.value)}
      />

      {error && <ErrorState message={error} />}

      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : '저장하기'}
      </Button>
    </form>
  );
}