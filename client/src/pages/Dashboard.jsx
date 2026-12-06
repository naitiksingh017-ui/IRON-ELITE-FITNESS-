import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  if (!user) return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20"><div className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="font-condensed text-5xl uppercase">Sign in required</h1><Link to="/login" className="mt-6 inline-flex h-12 items-center bg-brand-red px-6 text-sm font-bold uppercase text-white">Sign in</Link></div></main>
  );
  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <section className="bg-brand-black py-12 text-white"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">Member dashboard</p><h1 className="font-condensed mt-2 text-5xl uppercase">Hello, {user.name}</h1></div></section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-10 md:grid-cols-3 lg:px-8">
        <article className="bg-white p-6"><p className="text-xs font-bold uppercase text-brand-red">Membership</p><h2 className="font-condensed mt-3 text-3xl uppercase">Pro plan</h2><p className="mt-3 text-sm text-brand-grey/60">Status: Demo active</p></article>
        <article className="bg-white p-6"><p className="text-xs font-bold uppercase text-brand-red">Next session</p><h2 className="font-condensed mt-3 text-3xl uppercase">Strength</h2><p className="mt-3 text-sm text-brand-grey/60">Schedule to be connected</p></article>
        <article className="bg-white p-6"><p className="text-xs font-bold uppercase text-brand-red">Account</p><h2 className="font-condensed mt-3 text-3xl uppercase">{user.email}</h2><button type="button" onClick={logout} className="mt-5 text-sm font-bold text-brand-red">Sign out</button></article>
      </section>
    </main>
  );
}
