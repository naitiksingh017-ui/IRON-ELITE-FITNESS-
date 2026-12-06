import { Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center bg-brand-red"><Dumbbell size={22} /></span>
            <span className="font-condensed text-xl font-semibold">IRON<span className="text-brand-red">PULSE</span></span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">A stronger body. A stronger mindset. Train with a community that is committed to progress.</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">Quick links</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link className="hover:text-white" to="/#about">About us</Link>
            <Link className="hover:text-white" to="/#services">Training</Link>
            <Link className="hover:text-white" to="/#membership">Membership</Link>
            <Link className="hover:text-white" to="/#shop">Gym shop</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">Opening hours</h3>
          <div className="space-y-2 text-sm text-gray-400">
            <p>Monday – Friday: 5 AM – 11 PM</p>
            <p>Saturday: 6 AM – 9 PM</p>
            <p>Sunday: 7 AM – 8 PM</p>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">Follow the pulse</h3>
          <div className="flex gap-3">
            {['IG', 'FB', 'YT'].map((label) => (
              <a key={label} href="#" className="grid h-10 w-10 place-items-center border border-white/15 text-xs font-bold transition hover:border-brand-red hover:bg-brand-red" aria-label={`${label} social profile`}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-5 py-5 text-xs text-gray-500 sm:flex-row sm:justify-between lg:px-8">
        <p>© {currentYear} IronPulse Fitness. All rights reserved.</p>
        <p>Privacy · Terms</p>
      </div>
    </footer>
  );
}
