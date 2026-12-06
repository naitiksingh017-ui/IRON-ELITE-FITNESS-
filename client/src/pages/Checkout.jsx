import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  if (placed) return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20"><div className="mx-auto max-w-xl px-5 py-24 text-center"><p className="text-xs font-bold uppercase tracking-widest text-brand-red">Order confirmed</p><h1 className="font-condensed mt-3 text-5xl uppercase">Thank you</h1><p className="mt-5 text-brand-grey/70">This demo order completed successfully. Razorpay test payment can be connected using test keys.</p><Link to="/shop" className="mt-7 inline-flex h-12 items-center bg-brand-red px-6 text-sm font-bold uppercase text-white">Continue shopping</Link></div></main>
  );

  if (!items.length) return <main className="min-h-screen bg-[#f4f4f2] pt-20"><div className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="font-condensed text-5xl uppercase">No items to checkout</h1><Link to="/shop" className="mt-6 inline-flex h-12 items-center bg-brand-red px-6 text-sm font-bold uppercase text-white">Browse shop</Link></div></main>;

  const submit = (event) => { event.preventDefault(); clearCart(); setPlaced(true); };
  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <form onSubmit={submit} className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_340px] lg:px-8">
        <section className="bg-white p-6 sm:p-8"><h1 className="font-condensed mb-7 text-4xl uppercase">Shipping details</h1><div className="grid gap-4 sm:grid-cols-2">
          {['Full name','Email','Phone','Pincode','Address','City'].map((label) => <label key={label} className={label === 'Address' ? 'sm:col-span-2' : ''}><span className="mb-2 block text-xs font-bold uppercase tracking-wider">{label}</span><input required type={label === 'Email' ? 'email' : 'text'} className="h-12 w-full border border-black/15 px-3 outline-none focus:border-brand-red" /></label>)}
        </div></section>
        <aside className="h-fit bg-brand-black p-7 text-white"><h2 className="font-condensed text-2xl uppercase">Payment</h2><p className="mt-4 text-sm text-gray-300">Test mode — no real charge</p><p className="mt-5 flex justify-between text-xl font-bold"><span>Total</span><span>₹{totalPrice.toLocaleString('en-IN')}</span></p><button type="submit" className="mt-6 h-12 w-full bg-brand-red text-sm font-bold uppercase">Place demo order</button></aside>
      </form>
    </main>
  );
}
