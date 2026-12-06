const content = {
  about: { eyebrow: 'About the gym', title: 'More than just a gym', text: 'IronPulse Fitness brings modern equipment, knowledgeable coaches, and a supportive community together. We design the training environment to welcome every level of experience.' },
  services: { eyebrow: 'Training services', title: 'Built for your goals', text: 'Choose strength training, cardio fitness, group classes, or coaching support. Every programme can be adapted to your current level and personal goals.' },
  privacy: { eyebrow: 'Legal', title: 'Privacy policy', text: 'This demo website stores only local demo account and cart information in the browser. Live collection and processing should be disclosed and secured before commercial launch.' },
  terms: { eyebrow: 'Legal', title: 'Terms of use', text: 'This website is an implementation demo. Membership applications, sample products, prices, and payment confirmations should be replaced with verified business terms before launch.' },
};

export default function InfoPage({ type }) {
  const page = content[type] || content.about;
  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <section className="bg-brand-black py-16 text-white"><div className="mx-auto max-w-5xl px-5 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">{page.eyebrow}</p><h1 className="font-condensed mt-3 text-6xl uppercase">{page.title}</h1></div></section>
      <section className="mx-auto max-w-5xl px-5 py-16 lg:px-8"><p className="text-lg leading-8 text-brand-grey/75">{page.text}</p></section>
    </main>
  );
}
