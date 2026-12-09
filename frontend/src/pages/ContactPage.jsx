import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, ChevronDown } from 'lucide-react';
import { GYM_INFO } from '../assets/branding';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

const FAQS = [
  {
    q: 'How do I receive my digital gym membership QR card?',
    a: 'Immediately after completing checkout on the Memberships page, your digital card and unique QR code are generated and visible on both the Memberships page and your User Dashboard.',
  },
  {
    q: 'Are the supplement batches genuine and verified?',
    a: 'Every supplement listing includes batch numbers, expiry dates, full nutrition facts, allergen alerts, and manufacturer verification details.',
  },
  {
    q: 'Can I cancel or reschedule a personal training session?',
    a: 'Yes! Open your User Dashboard → Training Bookings to reschedule to a different date/slot or cancel anytime.',
  },
  {
    q: 'What are the delivery charges and shipping timelines?',
    a: 'Orders of ₹2,999 or more qualify for free shipping across India. Orders below ₹2,999 carry a flat ₹149 shipping fee.',
  },
];

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSending(true);
      const { data } = await api.post('/community/contact', { ...form, type: 'enquiry' });
      showToast(data.message);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to send message.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Gym Location &amp; Member Support
        </p>
        <h1 className="section-title mt-1">CONTACT &amp; SUPPORT</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Have questions about gym memberships, commercial equipment orders, or coaching slots?
          Reach out directly or visit our flagship studio (placeholder demo details below).
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Info + Map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="card-surface space-y-4 p-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
              <div>
                <p className="font-bold text-white">Flagship Studio Address</p>
                <p className="text-zinc-400">{GYM_INFO.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
              <div>
                <p className="font-bold text-white">Phone</p>
                <p className="text-zinc-400">{GYM_INFO.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
              <div>
                <p className="font-bold text-white">Email Support</p>
                <p className="text-zinc-400">{GYM_INFO.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
              <div>
                <p className="font-bold text-white">Operating Hours</p>
                <p className="text-zinc-400">{GYM_INFO.hours}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${GYM_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full py-3 text-xs uppercase"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#141414]">
            <iframe
              title="Iron Elite Fitness Location Map"
              src={GYM_INFO.mapEmbedUrl}
              className="h-64 w-full border-0 grayscale invert contrast-125"
              loading="lazy"
            />
          </div>
        </div>

        {/* Enquiry Form */}
        <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-3xl font-bold uppercase text-white">
            Send Us an Enquiry
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                Your Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full Name"
                className="input-dark"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="input-dark"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="input-dark"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                Subject
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Membership / Order / Coaching"
                className="input-dark"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
              Message
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can our team assist you?"
              className="input-dark"
            />
          </div>

          <button type="submit" disabled={sending} className="btn-primary w-full py-3.5 text-xs uppercase">
            <Send className="h-4 w-4" /> {sending ? 'Sending...' : 'Submit Enquiry'}
          </button>
        </form>
      </div>

      {/* FAQs */}
      <div className="mt-16">
        <h2 className="font-display text-3xl font-bold uppercase text-white">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={faq.q} className="card-surface overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#FF6B00] transition ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="border-t border-zinc-800 px-5 py-4 text-sm text-zinc-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
