import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const { addItem } = useCart();

  if (!product) return (
    <main className="min-h-screen bg-[#f4f4f2] pt-32 text-center"><h1 className="font-condensed text-5xl uppercase">Product not found</h1><Link className="mt-5 inline-block text-brand-red" to="/shop">Back to shop</Link></main>
  );

  return (
    <main className="min-h-screen bg-white pt-20">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <Link to="/shop" className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase"><ArrowLeft size={16} /> Back to shop</Link>
        <div className="grid gap-10 lg:grid-cols-2">
          <img src={product.image} alt={product.name} className="h-[520px] w-full object-cover" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">{product.category} · {product.brand}</p>
            <h1 className="font-condensed mt-3 text-5xl font-semibold uppercase leading-none">{product.name}</h1>
            <p className="mt-6 max-w-xl leading-7 text-brand-grey/75">{product.description}</p>
            <p className="mt-6 text-3xl font-bold">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="mt-2 text-sm text-brand-grey/60">{product.stock} in stock</p>
            <button type="button" onClick={() => addItem(product)} className="mt-7 inline-flex h-14 items-center gap-3 bg-brand-red px-7 text-sm font-bold uppercase text-white"><ShoppingCart size={19} /> Add to cart</button>
            <div className="mt-10 border-t border-black/10 pt-7">
              {Object.entries(product.details).map(([key, value]) => (
                <p key={key} className="mb-3 text-sm"><strong className="mr-2 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</strong>{value}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
