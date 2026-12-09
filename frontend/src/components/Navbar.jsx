import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  User,
  Menu,
  X,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import { BrandLogo } from '../assets/branding';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/equipment', label: 'Equipment' },
  { to: '/supplements', label: 'Supplements' },
  { to: '/memberships', label: 'Memberships' },
  { to: '/training', label: 'Coaching' },
  { to: '/workouts', label: 'Workouts' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#080808]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <BrandLogo size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  isActive
                    ? 'bg-[#FF6B00]/15 text-[#FF6B00]'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#181818] text-zinc-200 transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF6B00] px-1 text-[11px] font-bold text-black">
                {itemCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="hidden items-center gap-2 sm:flex">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-3 py-2 text-xs font-semibold text-[#FF6B00] transition hover:bg-[#FF6B00] hover:text-black"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin
                </Link>
              )}
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#181818] px-3 py-2 text-xs font-semibold text-white transition hover:border-[#FF6B00]"
              >
                <LayoutDashboard className="h-4 w-4 text-[#FF6B00]" />
                <span>{user?.name?.split(' ')[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#181818] text-zinc-400 transition hover:border-red-500/50 hover:text-red-400"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/login"
                className="rounded-xl border border-zinc-800 bg-[#181818] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-200 transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ff8533]"
              >
                Join Now
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#181818] text-white lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#0d0d0d] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-wider ${
                    isActive
                      ? 'bg-[#FF6B00] text-black'
                      : 'bg-[#181818] text-zinc-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-zinc-800 pt-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full py-2.5 text-sm"
                >
                  <User className="h-4 w-4 text-[#FF6B00]" />
                  My Dashboard ({user?.name})
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full py-2.5 text-sm"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Admin Analytics Panel
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="rounded-lg border border-red-900/60 bg-red-950/30 py-2.5 text-sm font-semibold text-red-400"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary py-2.5 text-sm"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary py-2.5 text-sm"
                >
                  Join Now
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
