import React from 'react';
import { MessageCircle } from 'lucide-react';
import { GYM_INFO } from '../assets/branding';

export default function WhatsAppWidget() {
  const url = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello IRON ELITE FITNESS! I have an enquiry about memberships/equipment.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      title="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xl transition hover:scale-105 hover:bg-emerald-500"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Support</span>
    </a>
  );
}
