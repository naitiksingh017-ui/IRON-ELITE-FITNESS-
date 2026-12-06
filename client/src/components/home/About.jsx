import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const points = [
    'Modern strength and cardio equipment',
    'Professional, supportive trainers',
    'Strength and fitness programmes for every level',
    'A focus on a healthy, sustainable lifestyle',
  ];

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1100&q=85"
            alt="Athlete using gym equipment"
            className="h-[440px] w-full object-cover"
          />
          <div className="absolute -bottom-5 right-0 bg-brand-red px-7 py-5 text-white">
            <strong className="font-condensed block text-3xl uppercase">All levels</strong>
            <span className="text-xs uppercase tracking-wider">Everyone is welcome</span>
          </div>
        </div>
        <div className="lg:pl-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">About IronPulse</p>
          <h2 className="font-condensed mt-3 text-5xl font-semibold uppercase leading-none text-brand-black sm:text-6xl">
            More than just a gym
          </h2>
          <p className="mt-6 max-w-xl leading-7 text-brand-grey/80">
            IronPulse Fitness is built for people who want real progress. Whether you are starting out or chasing your next personal best, our coaches, equipment, and community help you move forward.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm font-semibold text-brand-grey">
                <CheckCircle2 className="shrink-0 text-brand-red" size={20} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
