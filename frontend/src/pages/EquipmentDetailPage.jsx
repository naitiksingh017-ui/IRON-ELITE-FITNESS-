import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Zap,
  Heart,
  Truck,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import api, { formatINR, formatDate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function EquipmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isInWishlist, toggleWishlist } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [prodRes, revRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/community/reviews?targetType=Product&targetId=${id}`),
        ]);
        setProduct(prodRes.data.product);
        setReviews(revRes.data.reviews || []);
      } catch {
        navigate('/equipment');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  if (loading || !product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="h-96 animate-pulse rounded-2xl bg-[#181818]" />
      </div>
    );
  }

  const wishlisted = isInWishlist('Product', product._id);

  const handleAddToCart = async (goCart = false) => {
    if (!isAuthenticated) {
      showToast('Please sign in to shop.', 'info');
      navigate('/login');
      return;
    }
    try {
      await addToCart({ itemType: 'Product', productId: product._id, quantity: qty });
      if (goCart) navigate('/cart');
      else showToast(`${product.name} added to cart.`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Unable to add item.', 'error');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      const { data } = await api.post('/community/reviews', {
        targetType: 'Product',
        targetId: product._id,
        ...reviewForm,
      });
      setReviews((prev) => [data.review, ...prev]);
      setReviewForm({ rating: 5, title: '', comment: '' });
      showToast('Review submitted!');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to submit review.', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/equipment"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-[#FF6B00]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Equipment Store
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#141414]">
            <img
              src={product.images?.[0]}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
            <span className="font-bold text-[#FF6B00]">{product.brand}</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400">{product.categoryGroup}</span>
          </div>

          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase text-white">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-amber-400">
              <Star className="h-4 w-4 fill-current" />
              <strong className="text-white">{product.rating}</strong>
              <span className="text-zinc-400">({product.numReviews} reviews)</span>
            </span>
            <span className={product.stock > 0 ? 'text-emerald-400' : 'text-red-400'}>
              {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold text-[#FF6B00]">
              {formatINR(product.finalPrice)}
            </span>
            {product.discountPercent > 0 && (
              <>
                <span className="text-lg text-zinc-500 line-through">{formatINR(product.price)}</span>
                <span className="rounded bg-[#FF6B00]/15 px-2 py-0.5 text-xs font-bold text-[#FF6B00]">
                  SAVE {product.discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{product.description}</p>

          {/* Specifications */}
          {product.specifications?.length > 0 && (
            <div className="mt-6 rounded-xl border border-zinc-800 bg-[#141414] p-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                Technical Specifications
              </h3>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="rounded-lg bg-[#0c0c0c] p-2.5 text-xs">
                    <dt className="text-zinc-500">{spec.label}</dt>
                    <dd className="mt-0.5 font-semibold text-white">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-zinc-700 bg-[#181818]">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-sm font-bold text-white hover:text-[#FF6B00]"
              >
                -
              </button>
              <span className="px-3 text-sm font-bold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock || 10, q + 1))}
                className="px-3.5 py-2.5 text-sm font-bold text-white hover:text-[#FF6B00]"
              >
                +
              </button>
            </div>

            <button
              onClick={() => handleAddToCart(false)}
              disabled={product.stock <= 0}
              className="btn-secondary flex-1 py-3 text-xs uppercase"
            >
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </button>
            <button
              onClick={() => handleAddToCart(true)}
              disabled={product.stock <= 0}
              className="btn-primary flex-1 py-3 text-xs uppercase"
            >
              <Zap className="h-4 w-4" /> Buy Now
            </button>
            <button
              onClick={async () => {
                if (!isAuthenticated) return navigate('/login');
                await toggleWishlist('Product', product._id);
              }}
              className={`flex h-11 w-11 items-center justify-center rounded-lg border ${
                wishlisted
                  ? 'border-[#FF6B00] bg-[#FF6B00] text-black'
                  : 'border-zinc-700 bg-[#181818] text-white'
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-zinc-400">
            <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#121212] p-3">
              <Truck className="h-4 w-4 text-[#FF6B00]" />
              <span>Free delivery above ₹2,999</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#121212] p-3">
              <ShieldCheck className="h-4 w-4 text-[#FF6B00]" />
              <span>Demo Commercial Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-14 border-t border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-bold uppercase text-white">Customer Reviews</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form onSubmit={submitReview} className="card-surface space-y-3 p-5 lg:col-span-5">
            <h3 className="text-sm font-bold text-white">Write a Product Review</h3>
            <select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
              className="input-dark"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Review headline"
              value={reviewForm.title}
              onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
              className="input-dark"
            />
            <textarea
              required
              rows={3}
              placeholder="Share your experience with build quality and delivery..."
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              className="input-dark"
            />
            <button type="submit" className="btn-primary w-full py-2.5 text-xs uppercase">
              Submit Review
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {reviews.length === 0 ? (
              <p className="text-sm text-zinc-400">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((r) => (
                <div key={r._id} className="card-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{r.userName}</span>
                    <span className="text-xs text-zinc-500">{formatDate(r.createdAt)}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  {r.title && <p className="mt-2 text-sm font-bold text-white">{r.title}</p>}
                  <p className="mt-1 text-xs text-zinc-300">{r.comment}</p>
                  <p className="mt-2 flex items-center gap-1 text-[11px] text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> Verified Customer
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
