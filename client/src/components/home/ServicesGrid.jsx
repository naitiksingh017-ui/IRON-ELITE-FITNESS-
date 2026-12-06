import { Dumbbell, HeartPulse, Users } from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength training',
    text: 'Structured strength sessions designed to improve technique, confidence, and performance.',
  },
  {
    icon: HeartPulse,
    title: 'Cardio fitness',
    text: 'Build stamina and endurance with modern cardio equipment and goal-focused training.',
  },
  {
    icon: Users,
    title: 'Group classes',
    text: 'Train together in energetic classes that keep you motivated and moving.',
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-[#f4f4f2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">Find your training</p>
            <h2 className="font-condensed mt-3 text-5xl font-semibold uppercase leading-none text-brand-black sm:text-6xl">Built for your goals</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-brand-grey/70">From first sessions to advanced programmes, choose a way to train that fits your level.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group border-t-4 border-brand-red bg-white p-8 shadow-[0_12px_35px_rgba(16,16,16,.06)] transition hover:-translate-y-1">
              <span className="grid h-14 w-14 place-items-center bg-brand-red text-white"><Icon size={28} /></span>
              <h3 className="font-condensed mt-7 text-3xl font-semibold uppercase text-brand-black">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-grey/75">{text}</p>
              <a href="#membership" className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-brand-red">View membership →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
