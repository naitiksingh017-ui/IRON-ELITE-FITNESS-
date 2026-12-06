import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { addItem } = useCart();
  const filtered = useMemo(() => products.filter((product) =>
    (category === 'All' || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  ), [search, category]);

  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-20">
      <section className="bg-brand-black py-16 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">Fuel the work</p>
          <h1 className="font-condensed mt-3 text-6xl font-semibold uppercase">Gym shop</h1>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex h-12 max-w-md items-center gap-3 border border-black/10 bg-white px-4">
            <Search size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full outline-none" placeholder="Search products" />
          </label>
          <label className="flex h-12 items-center gap-3 border border-black/10 bg-white px-4">
            <SlidersHorizontal size={17} />
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="outline-none">
              <option>All</option><option>Supplements</option><option>Accessories</option>
            </select>
          </label>
        </div>
        {filtered.length === 0 ? (
          <div className="border border-black/10 bg-white p-12 text-center"><h2 className="font-condensed text-3xl uppercase">No products found</h2></div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <article key={product.id} className="group bg-white shadow-[0_10px_30px_rgba(16,16,16,.06)]">
                <Link to={`/shop/${product.slug}`}><img src={product.image} alt={product.name} className="h-64 w-full object-cover" /></Link>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-red">{product.category}</p>
                  <Link to={`/shop/${product.slug}`}><h2 className="font-condensed mt-2 text-2xl font-semibold uppercase">{product.name}</h2></Link>
                  <div className="mt-4 flex items-center justify-between">
                    <strong className="text-lg">₹{product.price.toLocaleString('en-IN')}</strong>
                    <button type="button" onClick={() => addItem(product)} className="h-10 bg-brand-red px-4 text-xs font-bold uppercase text-white">Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
