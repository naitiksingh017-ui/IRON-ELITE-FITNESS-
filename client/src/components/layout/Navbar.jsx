import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { user } = useAuth();
  const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Services', '/services'],
    ['Membership', '/membership'],
    ['Shop', '/shop'],
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 text-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="IronPulse Fitness home">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
            <rect width="42" height="42" rx="4" fill="#E31B23" />
            <path d="M9 21h5l3-7 5 14 4-10 3 3h4" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="round" />
            <path d="M10 15v12M32 15v12" stroke="white" strokeWidth="2.5" />
          </svg>
          <span className="font-condensed text-xl font-semibold tracking-wide">
            IRON<span className="text-brand-red">PULSE</span>
          </span>
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center border border-white/20 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`${open ? 'flex' : 'hidden'} absolute left-0 top-20 w-full flex-col border-t border-white/10 bg-brand-black px-5 py-5 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0`}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-8">
            {links.map(([label, to]) => (
              <Link
                key={label}
                to={to}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-3 text-sm font-semibold uppercase tracking-wider text-gray-200 transition hover:text-brand-red lg:border-0 lg:py-0"
              >
                {label}
              </Link>
            ))}
          </div>
          <Link
            to={user ? '/dashboard' : '/login'}
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex h-11 items-center justify-center bg-brand-red px-5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600 lg:ml-8 lg:mt-0"
          >
            {user ? 'Dashboard' : 'Sign in'}
          </Link>
          <Link to="/cart" onClick={() => setOpen(false)} className="relative mt-4 grid h-11 w-11 place-items-center border border-white/20 lg:ml-3 lg:mt-0" aria-label={`Cart with ${count} items`}>
            <ShoppingCart size={19} />
            {count > 0 && <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-brand-red px-1 text-[10px]">{count}</span>}
          </Link>
        </div>
      </nav>
    </header>
  );
}
