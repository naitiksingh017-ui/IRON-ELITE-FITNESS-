import { useState } from 'react';
import { Check } from 'lucide-react';

const plans = [
  { name: 'Basic', price: '₹999', duration: 'Monthly', benefits: ['Gym floor access', 'Locker access', 'Fitness assessment'] },
  { name: 'Pro', price: '₹1,499', duration: 'Monthly', popular: true, benefits: ['Everything in Basic', 'Unlimited group classes', 'Monthly trainer session'] },
  { name: 'Elite', price: '₹2,499', duration: 'Monthly', benefits: ['Everything in Pro', 'Weekly personal training', 'Nutrition guidance'] },
];

export default function Membership() {
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState('Pro');

  if (submitted) return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20"><div className="mx-auto max-w-xl px-5 py-24 text-center"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">Application received</p><h1 className="font-condensed mt-3 text-5xl uppercase">We’ll be in touch</h1><p className="mt-5 text-brand-grey/70">Your membership application has been recorded in this demo.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-7 h-12 bg-brand-red px-6 text-sm font-bold uppercase text-white">Submit another</button></div></main>
  );

  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <section className="bg-brand-black py-16 text-white"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">Join the community</p><h1 className="font-condensed mt-3 text-6xl uppercase">Membership</h1></div></section>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`border p-7 ${selected === plan.name ? 'border-brand-red bg-white' : 'border-black/10 bg-white'}`}>
              {plan.popular && <span className="mb-4 inline-block bg-brand-red px-3 py-1 text-[10px] font-bold uppercase text-white">Most popular</span>}
              <h2 className="font-condensed text-3xl uppercase">{plan.name}</h2><p className="mt-4 text-4xl font-bold">{plan.price}<span className="ml-2 text-sm font-normal text-brand-grey/60">/month</span></p>
              <ul className="my-6 space-y-3 border-t border-black/10 pt-5">{plan.benefits.map((benefit) => <li key={benefit} className="flex gap-2 text-sm"><Check size={17} className="text-brand-red" />{benefit}</li>)}</ul>
              <button type="button" onClick={() => setSelected(plan.name)} className={`h-11 w-full text-xs font-bold uppercase ${selected === plan.name ? 'bg-brand-red text-white' : 'border border-black/15'}`}>{selected === plan.name ? 'Selected' : 'Choose plan'}</button>
            </article>
          ))}
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="mx-auto mt-10 max-w-3xl bg-white p-7 sm:p-9">
          <h2 className="font-condensed text-4xl uppercase">Membership application</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label><span className="mb-2 block text-xs font-bold uppercase">Full name</span><input required className="h-12 w-full border border-black/15 px-3" /></label>
            <label><span className="mb-2 block text-xs font-bold uppercase">Email</span><input required type="email" className="h-12 w-full border border-black/15 px-3" /></label>
            <label><span className="mb-2 block text-xs font-bold uppercase">Mobile</span><input required className="h-12 w-full border border-black/15 px-3" /></label>
            <label><span className="mb-2 block text-xs font-bold uppercase">Age</span><input required type="number" min="16" className="h-12 w-full border border-black/15 px-3" /></label>
            <label className="sm:col-span-2"><span className="mb-2 block text-xs font-bold uppercase">Fitness goal</span><textarea required className="min-h-28 w-full border border-black/15 p-3" /></label>
          </div>
          <button type="submit" className="mt-6 h-12 bg-brand-red px-7 text-sm font-bold uppercase text-white">Submit {selected} application</button>
        </form>
      </section>
    </main>
  );
}
