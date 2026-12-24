import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { getDashboardHome } from '../../routes/RoleBasedRoute';
import { validateEmail, validatePhone } from '../../utils/formatters';

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'PLAYER',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!validatePhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    if (form.password.length < 8) nextErrors.password = 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      const created = await register(form);
      showToast('Account created in frontend preview mode.');
      navigate(getDashboardHome(created.role), { replace: true });
    } catch (err) {
      setErrors({ form: err.message || 'Registration failed.' });
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#DCE3DA] bg-white p-6 sm:p-10">
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Create Your PlayArena Account</h1>
        <p className="mt-1.5 text-sm text-[#55635A]">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#16A36A] hover:text-[#123D2A]">
            Sign in
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          {errors.form && (
            <div className="rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
              {errors.form}
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-[#202923]">Account Role</p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {[
                { value: 'PLAYER', label: 'Player', desc: 'Book grounds, join teams & enter cups' },
                { value: 'OWNER', label: 'Ground Owner', desc: 'List venues, manage slots & earnings' },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setForm({ ...form, role: option.value })}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    form.role === option.value
                      ? 'border-[#123D2A] bg-[#EFF3ED]'
                      : 'border-[#DCE3DA] bg-white hover:border-[#16A36A]'
                  }`}
                >
                  <span className="block font-display text-base font-bold text-[#123D2A]">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#55635A]">{option.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#202923]">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3.5 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-[#B91C1C]">{errors.name}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-[#202923]">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98401 44210"
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3.5 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#202923]">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3.5 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#202923]">Password</label>
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-lg border border-[#DCE3DA] py-2.5 pr-10 pl-3.5 text-sm focus:border-[#16A36A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute top-2.5 right-2.5 text-[#55635A]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-[#B91C1C]">{errors.password}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-[#202923]">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3.5 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-[#B91C1C]">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123D2A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16A36A] disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
