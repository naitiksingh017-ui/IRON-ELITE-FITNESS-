const plans = [
  { name: 'Basic', price: '₹999', duration: '/month', features: ['Gym floor access', 'Locker access', 'Fitness assessment'] },
  { name: 'Pro', price: '₹1,499', duration: '/month', features: ['Everything in Basic', 'Unlimited group classes', 'Monthly trainer session'], popular: true },
  { name: 'Elite', price: '₹2,499', duration: '/month', features: ['Everything in Pro', 'Weekly personal training', 'Nutrition guidance'] },
];

export default function PlansPreview() {
  return (
    <section id="membership" className="bg-brand-black py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">Membership plans</p>
          <h2 className="font-condensed mt-3 text-5xl font-semibold uppercase sm:text-6xl">Choose your commitment</h2>
        </div>
        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`relative border p-7 ${plan.popular ? 'border-brand-red bg-[#1b1b1b]' : 'border-white/10 bg-brand-grey/40'}`}>
              {plan.popular && <span className="absolute right-0 top-0 bg-brand-red px-4 py-2 text-[10px] font-bold uppercase tracking-widest">Most popular</span>}
              <h3 className="font-condensed text-3xl font-semibold uppercase">{plan.name}</h3>
              <p className="mt-5">
                <strong className="font-condensed text-5xl">{plan.price}</strong>
                <span className="ml-2 text-sm text-gray-400">{plan.duration}</span>
              </p>
              <ul className="my-7 border-t border-white/10 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="mb-3 text-sm text-gray-300"><span className="mr-3 text-brand-red">✓</span>{feature}</li>
                ))}
              </ul>
              <a href="#join" className={`inline-flex h-12 w-full items-center justify-center text-sm font-bold uppercase tracking-wider ${plan.popular ? 'bg-brand-red text-white hover:bg-red-600' : 'border border-white/20 text-white hover:border-brand-red hover:text-brand-red'}`}>
                Get started
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
