import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[720px] items-center overflow-hidden text-white">
      <img
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
        alt="Athlete training in a modern gym"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,16,.96)_0%,rgba(16,16,16,.82)_46%,rgba(16,16,16,.28)_100%)]" />
      <div className="absolute bottom-0 right-0 h-2 w-1/3 bg-brand-red" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 lg:px-8">
        <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-red">
          <span className="h-px w-8 bg-brand-red" /> Train hard. Live strong.
        </p>
        <h1 className="font-condensed max-w-4xl text-6xl font-semibold uppercase leading-[0.92] sm:text-7xl lg:text-[102px]">
          Unleash your<br /><span className="text-brand-red">full potential.</span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-7 text-gray-200 sm:text-lg">
          Modern equipment, expert coaching, and an electrifying community — everything you need to become stronger.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#membership" className="inline-flex h-14 items-center gap-3 bg-brand-red px-6 text-sm font-bold uppercase tracking-wider transition hover:bg-red-600">
            Start training <ArrowRight size={18} />
          </a>
          <a href="#services" className="inline-flex h-14 items-center border border-white/30 px-6 text-sm font-bold uppercase tracking-wider transition hover:border-white hover:bg-white hover:text-brand-black">
            Explore programs
          </a>
        </div>
      </div>
    </section>
  );
}
