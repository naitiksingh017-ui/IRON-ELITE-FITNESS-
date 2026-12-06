import { Link } from 'react-router-dom';

export default function NotFound() {
  return <main className="min-h-screen bg-brand-black pt-20 text-white"><div className="mx-auto max-w-xl px-5 py-24 text-center"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">Error 404</p><h1 className="font-condensed mt-3 text-7xl uppercase">Page not found</h1><Link to="/" className="mt-7 inline-flex h-12 items-center bg-brand-red px-7 text-sm font-bold uppercase">Back home</Link></div></main>;
}
