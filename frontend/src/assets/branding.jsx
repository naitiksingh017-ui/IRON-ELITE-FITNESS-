import React from 'react';

export const BrandLogo = ({ size = 'md', showTagline = false }) => {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`${iconSize} flex items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B00] to-amber-500 text-black shadow-glow`}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="2.4">
          <path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="leading-none">
        <span className={`font-display ${titleSize} font-extrabold uppercase tracking-wider text-white`}>
          IRON <span className="text-[#FF6B00]">ELITE</span> FITNESS
        </span>
        {showTagline && (
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
            BUILD YOUR BODY. MASTER YOUR MIND.
          </p>
        )}
      </div>
    </div>
  );
};

export const GYM_INFO = {
  name: 'IRON ELITE FITNESS',
  tagline: 'BUILD YOUR BODY. MASTER YOUR MIND.',
  address: '42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038 (Demo Address)',
  phone: '+91 98765 43210',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210',
  email: 'support@ironelitefitness.in',
  hours: 'Mon - Sat: 5:30 AM – 11:00 PM | Sun: 7:00 AM – 8:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Indiranagar+100+Feet+Road+Bengaluru&output=embed',
};
