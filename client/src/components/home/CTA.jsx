import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="join" className="bg-white py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">Ready to begin?</p>
          <h2 className="font-condensed mt-2 text-5xl font-semibold uppercase text-brand-black">Your strongest self starts here</h2>
        </div>
        <a href="mailto:info@ironpulsefitness.com" className="inline-flex h-14 shrink-0 items-center gap-3 bg-brand-red px-7 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600">
          Start today <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
