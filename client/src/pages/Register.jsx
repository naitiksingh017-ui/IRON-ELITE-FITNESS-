import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  return (
    <main className="min-h-screen bg-[#f4f4f2] px-5 pb-16 pt-32">
      <form onSubmit={(event) => { event.preventDefault(); login(email, name); navigate('/dashboard'); }} className="mx-auto w-full max-w-md bg-white p-8 shadow-[0_14px_40px_rgba(16,16,16,.08)]">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-red">Join IronPulse</p>
        <h1 className="font-condensed mt-2 text-5xl uppercase">Create account</h1>
        <label className="mt-7 block"><span className="mb-2 block text-xs font-bold uppercase">Full name</span><input required value={name} onChange={(event) => setName(event.target.value)} className="h-12 w-full border border-black/15 px-3 outline-none focus:border-brand-red" /></label>
        <label className="mt-4 block"><span className="mb-2 block text-xs font-bold uppercase">Email</span><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 w-full border border-black/15 px-3 outline-none focus:border-brand-red" /></label>
        <label className="mt-4 block"><span className="mb-2 block text-xs font-bold uppercase">Password</span><input required minLength="6" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 w-full border border-black/15 px-3 outline-none focus:border-brand-red" /></label>
        <button type="submit" className="mt-6 h-12 w-full bg-brand-red text-sm font-bold uppercase text-white">Create account</button>
        <p className="mt-5 text-center text-sm">Already a member? <Link to="/login" className="font-bold text-brand-red">Sign in</Link></p>
      </form>
    </main>
  );
}
