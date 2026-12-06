import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="bg-brand-red py-16 text-white">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <div className="flex justify-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={18} fill="currentColor" />)}
        </div>
        <blockquote className="font-condensed mt-6 text-3xl font-semibold uppercase leading-tight sm:text-5xl">
          “The coaches keep me accountable, and every workout feels like progress.”
        </blockquote>
        <p className="mt-5 text-xs font-bold uppercase tracking-widest">IronPulse member</p>
      </div>
    </section>
  );
}
