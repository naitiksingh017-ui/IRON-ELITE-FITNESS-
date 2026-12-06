import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeItem, itemsPrice, deliveryCharge, totalPrice } = useCart();
  if (!items.length) return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20"><div className="mx-auto max-w-5xl px-5 py-24 text-center"><h1 className="font-condensed text-5xl uppercase">Your cart is empty</h1><Link to="/shop" className="mt-6 inline-flex h-12 items-center bg-brand-red px-6 text-sm font-bold uppercase text-white">Shop products</Link></div></main>
  );
  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <h1 className="font-condensed mb-8 text-5xl font-semibold uppercase">Your cart</h1>
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="grid grid-cols-[90px_1fr] gap-4 bg-white p-4 sm:grid-cols-[110px_1fr_auto]">
                <img src={item.image} alt={item.name} className="h-24 w-full object-cover" />
                <div><h2 className="font-condensed text-xl uppercase">{item.name}</h2><p className="mt-2 text-sm text-brand-grey/60">₹{item.price.toLocaleString('en-IN')}</p></div>
                <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end">
                  <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button>
                  <div className="flex items-center border border-black/10"><button type="button" className="p-2" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button><span className="w-8 text-center text-sm">{item.quantity}</span><button type="button" className="p-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button></div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit bg-brand-black p-7 text-white">
            <h2 className="font-condensed text-2xl uppercase">Order summary</h2>
            <div className="mt-5 space-y-3 border-b border-white/10 pb-5 text-sm"><p className="flex justify-between"><span>Items</span><span>₹{itemsPrice.toLocaleString('en-IN')}</span></p><p className="flex justify-between"><span>Delivery</span><span>{deliveryCharge ? `₹${deliveryCharge}` : 'Free'}</span></p></div>
            <p className="mt-5 flex justify-between text-lg font-bold"><span>Total</span><span>₹{totalPrice.toLocaleString('en-IN')}</span></p>
            <Link to="/checkout" className="mt-6 flex h-12 items-center justify-center bg-brand-red text-sm font-bold uppercase">Checkout</Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
