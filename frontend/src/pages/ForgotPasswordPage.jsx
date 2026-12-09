import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, Mail, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [demoHint, setDemoHint] = useState('');
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleRequestToken = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      showToast(data.message);
      if (data.demoResetToken) {
        setDemoHint(data.demoResetToken);
        setToken(data.demoResetToken);
      }
      setStep(2);
    } catch (err) {
      showToast(err.response?.data?.message || 'Request failed.', 'error');
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/reset-password', { token, password });
      showToast(data.message);
      navigate('/login');
    } catch (err) {
      showToast(err.response?.data?.message || 'Reset failed.', 'error');
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="card-surface p-7 sm:p-8">
        <h1 className="font-display text-3xl font-extrabold uppercase text-white">
          Reset Password
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          {step === 1
            ? 'Enter your account email to generate a secure reset token.'
            : 'Enter your reset token and choose a new password.'}
        </p>

        {step === 1 ? (
          <form onSubmit={handleRequestToken} className="mt-6 space-y-4">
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
            <button type="submit" className="btn-primary w-full py-3 text-sm">
              Generate Reset Token <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="mt-6 space-y-4">
            {demoHint && (
              <div className="rounded-lg border border-[#FF6B00]/40 bg-[#FF6B00]/10 p-3 text-xs text-zinc-200">
                <strong>Dev/Demo Token:</strong>{' '}
                <code className="break-all text-[#FF6B00]">{demoHint}</code>
              </div>
            )}
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Reset Token"
                className="input-dark pl-10"
              />
            </div>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New password (min 6 chars)"
              className="input-dark"
            />
            <button type="submit" className="btn-primary w-full py-3 text-sm">
              Update Password
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-xs text-zinc-400">
          Remembered your password?{' '}
          <Link to="/login" className="text-[#FF6B00] hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
