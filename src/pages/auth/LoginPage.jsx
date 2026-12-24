import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { getDashboardHome } from '../../routes/RoleBasedRoute';
import { DEMO_ACCOUNTS } from '../../data/mockData';
import { MEDIA_ASSETS, STORAGE_KEYS } from '../../utils/constants';
import { validateEmail } from '../../utils/formatters';
import Modal from '../../components/Modal';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(() => localStorage.getItem(STORAGE_KEYS.REMEMBER) || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(localStorage.getItem(STORAGE_KEYS.REMEMBER)));
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!validateEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      const signedInUser = await login({ email, password, rememberMe });
      showToast(`Welcome back, ${signedInUser.name}.`);
      const destination = location.state?.from?.pathname || getDashboardHome(signedInUser.role);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || 'Sign in failed.');
    }
  };

  const applyDemo = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  const handleForgotSubmit = (event) => {
    event.preventDefault();
    if (!validateEmail(resetEmail)) {
      showToast('Enter a valid email address.', 'error');
      return;
    }
    setForgotOpen(false);
    setResetEmail('');
    showToast('Password reset flow prepared for backend integration.', 'info');
  };

  return (
    <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="relative hidden overflow-hidden rounded-2xl bg-[#123D2A] lg:block">
        <img
          src={MEDIA_ASSETS.tournament}
          alt="Floodlit PlayArena football match"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123D2A] via-[#123D2A]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 text-white">
          <h2 className="font-display text-3xl font-bold leading-tight">
            One account for every pitch, team roster, and weekend cup.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80">
            JWT-ready login workflow supporting Players, Ground Owners, and Platform Admins.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE3DA] bg-white p-6 sm:p-10">
        <h1 className="font-display text-3xl font-bold text-[#123D2A]">Sign in to PlayArena</h1>
        <p className="mt-1.5 text-sm text-[#55635A]">
          New here?{' '}
          <Link to="/register" className="font-semibold text-[#16A36A] hover:text-[#123D2A]">
            Create an account
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          {error && (
            <div className="rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
              {error}
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-[#202923]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-lg border border-[#DCE3DA] px-3.5 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#202923]">Password</label>
            <div className="relative mt-1.5">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#DCE3DA] py-2.5 pr-10 pl-3.5 text-sm focus:border-[#16A36A] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-2.5 right-2.5 rounded p-0.5 text-[#55635A] hover:text-[#123D2A]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-[#55635A]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-[#16A36A]"
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="font-semibold text-[#16A36A] hover:text-[#123D2A]"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123D2A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16A36A] disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <div className="mt-8 border-t border-[#EFF3ED] pt-5">
          <p className="text-xs font-semibold text-[#55635A]">
            Preview accounts (click to autofill)
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.id}
                type="button"
                onClick={() => applyDemo(account)}
                className="rounded-lg border border-[#DCE3DA] bg-[#F8FAF7] px-3 py-2 text-left transition-colors hover:border-[#16A36A]"
              >
                <span className="block text-xs font-bold text-[#123D2A]">
                  {account.role === 'OWNER' ? 'Ground Owner' : account.role === 'ADMIN' ? 'Admin' : 'Player'}
                </span>
                <span className="block truncate text-[11px] text-[#55635A]">{account.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password"
        subtitle="Enter your registered email to receive a reset link once connected to the backend."
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <input
            type="email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-lg border border-[#DCE3DA] px-3.5 py-2.5 text-sm focus:border-[#16A36A] focus:outline-none"
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="rounded-lg border border-[#DCE3DA] px-4 py-2 text-sm font-semibold text-[#123D2A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#123D2A] px-4 py-2 text-sm font-semibold text-white"
            >
              Send Reset Link
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
