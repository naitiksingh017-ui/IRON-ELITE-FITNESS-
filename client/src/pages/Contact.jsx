import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <section className="bg-brand-black py-16 text-white"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">Talk to us</p><h1 className="font-condensed mt-3 text-6xl uppercase">Contact</h1></div></section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-2 lg:px-8">
        <div><h2 className="font-condensed text-4xl uppercase">Ready to start?</h2><p className="mt-4 max-w-md leading-7 text-brand-grey/70">Send a message and the gym team will help you choose the right programme or membership.</p><div className="mt-8 space-y-3 text-sm"><p><strong>Email:</strong> info@ironpulsefitness.com</p><p><strong>Phone:</strong> +91 00000 00000</p><p><strong>Hours:</strong> Mon–Fri 5 AM–11 PM</p></div></div>
        {submitted ? <div className="bg-white p-10 text-center"><p className="text-xs font-bold uppercase text-brand-red">Message sent</p><h2 className="font-condensed mt-3 text-4xl uppercase">Thank you</h2><button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-sm font-bold text-brand-red">Send another</button></div> :
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="space-y-4 bg-white p-7 sm:p-9">
          <label className="block"><span className="mb-2 block text-xs font-bold uppercase">Name</span><input required className="h-12 w-full border border-black/15 px-3" /></label>
          <label className="block"><span className="mb-2 block text-xs font-bold uppercase">Email</span><input required type="email" className="h-12 w-full border border-black/15 px-3" /></label>
          <label className="block"><span className="mb-2 block text-xs font-bold uppercase">Subject</span><input required className="h-12 w-full border border-black/15 px-3" /></label>
          <label className="block"><span className="mb-2 block text-xs font-bold uppercase">Message</span><textarea required className="min-h-32 w-full border border-black/15 p-3" /></label>
          <button type="submit" className="h-12 bg-brand-red px-7 text-sm font-bold uppercase text-white">Send message</button>
        </form>}
      </section>
    </main>
  );
}
