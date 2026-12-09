import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Youtube, Twitter, ArrowRight } from 'lucide-react';
import { BrandLogo, GYM_INFO } from '../assets/branding';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [policyModal, setPolicyModal] = useState(null);
  const { showToast } = useToast();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      setSubmitting(true);
      await api.post('/community/contact', {
        name: 'Newsletter Subscriber',
        email: email.trim(),
        subject: 'Newsletter Subscription',
        message: 'Subscribed via footer newsletter form.',
        type: 'newsletter',
      });
      showToast('Welcome to IRON ELITE! Subscribed to training & supplement updates.');
      setEmail('');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not subscribe right now.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-zinc-800 bg-[#050505] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" showTagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              An integrated strength ecosystem uniting commercial-grade gym equipment, lab-verified
              sports nutrition, certified coaching, and performance analytics.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                { Icon: Twitter, label: 'X / Twitter', href: 'https://x.com' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#181818] text-zinc-300 transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">Store & Gym</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/equipment" className="hover:text-[#FF6B00]">Gym Equipment</Link></li>
                <li><Link to="/supplements" className="hover:text-[#FF6B00]">Supplements Store</Link></li>
                <li><Link to="/memberships" className="hover:text-[#FF6B00]">Membership Plans</Link></li>
                <li><Link to="/training" className="hover:text-[#FF6B00]">Personal Training</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">Resources</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/workouts" className="hover:text-[#FF6B00]">Workout Library</Link></li>
                <li><Link to="/nutrition" className="hover:text-[#FF6B00]">Nutrition Guidance</Link></li>
                <li><Link to="/dashboard" className="hover:text-[#FF6B00]">Member Dashboard</Link></li>
                <li><Link to="/contact" className="hover:text-[#FF6B00]">Contact & Support</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter & Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Newsletter & Dispatch
            </h4>
            <p className="mt-2 text-sm text-zinc-400">
              Receive training splits, new equipment drops, and member-only coupon codes.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input-dark flex-1"
              />
              <button type="submit" disabled={submitting} className="btn-primary px-4 py-2.5">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-5 space-y-2 text-xs">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{GYM_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{GYM_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{GYM_INFO.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-6 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} IRON ELITE FITNESS. Demo catalog & prices displayed for
            platform demonstration.
          </p>
          <div className="flex items-center gap-5">
            <button onClick={() => setPolicyModal('terms')} className="hover:text-white">
              Terms of Service
            </button>
            <button onClick={() => setPolicyModal('privacy')} className="hover:text-white">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="card-surface max-w-lg p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              {policyModal === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {policyModal === 'terms'
                ? 'IRON ELITE FITNESS provides gym memberships, coaching bookings, fitness equipment, and educational nutrition guidance. Nutrition plans and supplement information on this platform are educational examples and not personalized medical prescriptions. Always consult a qualified physician before beginning an intense exercise or supplementation program.'
                : 'We collect only the account, shipping, membership, and fitness progress information you provide to operate your dashboard, verify Razorpay transactions securely, and fulfill orders. Passwords are hashed with bcrypt and never stored in plain text.'}
            </p>
            <button onClick={() => setPolicyModal(null)} className="btn-primary mt-5 w-full py-2.5 text-sm">
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
