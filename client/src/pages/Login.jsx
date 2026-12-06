import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="grid min-h-screen pt-20 lg:grid-cols-2">
      <div className="hidden bg-cover bg-center lg:block" style={{ backgroundImage: "linear-gradient(rgba(16,16,16,.35),rgba(16,16,16,.65)),url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85')" }} />
      <div className="flex items-center justify-center bg-[#f4f4f2] px-5 py-16">
        <form onSubmit={(event) => { event.preventDefault(); login(email); navigate('/dashboard'); }} className="w-full max-w-md bg-white p-8 shadow-[0_14px_40px_rgba(16,16,16,.08)]">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-red">Member access</p>
          <h1 className="font-condensed mt-2 text-5xl uppercase">Welcome back</h1>
          <label className="mt-7 block"><span className="mb-2 block text-xs font-bold uppercase">Email</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 w-full border border-black/15 px-3 outline-none focus:border-brand-red" /></label>
          <label className="mt-4 block"><span className="mb-2 block text-xs font-bold uppercase">Password</span><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 w-full border border-black/15 px-3 outline-none focus:border-brand-red" /></label>
          <button type="submit" className="mt-6 h-12 w-full bg-brand-red text-sm font-bold uppercase text-white">Sign in</button>
          <p className="mt-5 text-center text-sm">New to IronPulse? <Link to="/register" className="font-bold text-brand-red">Create account</Link></p>
        </form>
      </div>
    </main>
  );
}
