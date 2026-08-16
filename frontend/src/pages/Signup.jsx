import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';
import Button from '../components/Button';
import Banner from '../components/Banner';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
} from '../utils/validators';

export default function Signup() {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function validate() {
    const next = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      address: validateAddress(form.address),
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    try {
      await signup(form);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Signup failed. Please try again.');
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-ink-950 mb-1">Create your account</h1>
        <p className="text-ink-500 mb-6">Sign up to browse and rate stores.</p>

        <Banner type="error">{apiError}</Banner>
        <Banner type="success">{success ? 'Account created — taking you to login…' : ''}</Banner>

        <form onSubmit={handleSubmit}>
          <FormField
            label="Full name"
            value={form.name}
            onChange={update('name')}
            error={errors.name}
            placeholder="20–60 characters"
          />
          <FormField
            label="Email"
            type="email"
            value={form.email}
            onChange={update('email')}
            error={errors.email}
            placeholder="you@example.com"
          />
          <FormField
            label="Address"
            as="textarea"
            rows={2}
            value={form.address}
            onChange={update('address')}
            error={errors.address}
            placeholder="Optional, up to 400 characters"
          />
          <FormField
            label="Password"
            type="password"
            value={form.password}
            onChange={update('password')}
            error={errors.password}
            placeholder="8–16 chars, 1 uppercase, 1 special"
          />
          <Button type="submit" loading={loading} className="w-full mt-2">
            Sign up
          </Button>
        </form>

        <p className="text-sm text-ink-500 mt-6 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-ink-900 font-medium hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
