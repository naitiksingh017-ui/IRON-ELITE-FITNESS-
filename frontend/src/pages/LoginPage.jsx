import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { BrandLogo } from '../assets/branding';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const loggedUser = await login(email, password);
      showToast(`Welcome back, ${loggedUser.name}!`);
      navigate(loggedUser.role === 'admin' ? '/admin' : redirectTo, { replace: true });
    } catch (err) {
      showToast(err.response?.data?.message || 'Invalid login credentials.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="mx-auto flex min-h-[82vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="card-surface p-7 sm:p-8">
        <div className="mb-6 text-center">
          <div className="flex justify-center">
            <BrandLogo size="sm" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold uppercase text-white">
            Member Sign In
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Access your orders, digital QR membership card, bookings, and workouts.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-dark pl-10"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs text-[#FF6B00] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-dark pl-10"
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-sm">
            {submitting ? 'Signing In...' : 'Sign In'} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Demo Account Quick-Fill */}
        <div className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0d] p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Demo Credentials (One-Click Fill)
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillDemo('arjun@ironelite.in', 'Member@123')}
              className="rounded-lg border border-zinc-700 bg-[#181818] px-3 py-2 text-xs font-semibold text-zinc-200 hover:border-[#FF6B00]"
            >
              Demo Member
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin@ironelite.in', 'Admin@123')}
              className="rounded-lg border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-3 py-2 text-xs font-semibold text-[#FF6B00] hover:bg-[#FF6B00] hover:text-black"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-400">
          New to IRON ELITE?{' '}
          <Link to="/register" className="font-semibold text-[#FF6B00] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
