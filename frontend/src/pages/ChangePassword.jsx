import { useState } from 'react';
import api from '../api/axiosInstance';
import FormField from '../components/FormField';
import Button from '../components/Button';
import Banner from '../components/Banner';
import { validatePassword } from '../utils/validators';

export default function ChangePassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const pwError = validatePassword(newPassword);
    if (pwError) return setError(pwError);
    if (newPassword !== confirm) return setError('Passwords do not match');

    setLoading(true);
    try {
      await api.put('/auth/password', { newPassword });
      setSuccess(true);
      setNewPassword('');
      setConfirm('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update password');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold text-ink-950 mb-1">Change password</h1>
      <p className="text-ink-500 mb-6">Choose a new password for your account.</p>

      <Banner type="error">{error}</Banner>
      <Banner type="success">{success ? 'Password updated successfully.' : ''}</Banner>

      <form onSubmit={handleSubmit}>
        <FormField
          label="New password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="8–16 chars, 1 uppercase, 1 special"
        />
        <FormField
          label="Confirm new password"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <Button type="submit" loading={loading} className="w-full mt-2">
          Update password
        </Button>
      </form>
    </div>
  );
}
