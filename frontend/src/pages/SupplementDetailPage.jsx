import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  PackageCheck,
} from 'lucide-react';
import api, { formatINR, formatDate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function SupplementDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [sup, setSup] = useState(null);
  const [selectedFlavour, setSelectedFlavour] = useState('');
  const [selectedWeight, setSelectedWeight] = useState('');
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const [supRes, revRes] = await Promise.all([
          api.get(`/supplements/${id}`),
          api.get(`/community/reviews?targetType=Supplement&targetId=${id}`),
        ]);
        const s = supRes.data.supplement;
        setSup(s);
        setSelectedFlavour(s.flavour);
        setSelectedWeight(s.weight);
        setReviews(revRes.data.reviews || []);
      } catch {
        navigate('/supplements');
      }
    };
    load();
  }, [id, navigate]);

  if (!sup) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="h-96 animate-pulse rounded-2xl bg-[#181818]" />
      </div>
    );
  }

  const handleAdd = async () => {
    if (!isAuthenticated) {
      showToast('Please sign in to add supplements to cart.', 'info');
      navigate('/login');
      return;
    }
    try {
      await addToCart({
        itemType: 'Supplement',
        productId: sup._id,
        quantity: qty,
        variantLabel: `${selectedFlavour} • ${selectedWeight}`,
      });
      showToast(`${sup.name} added to cart.`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add to cart.', 'error');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return navigate('/login');
    const { data } = await api.post('/community/reviews', {
      targetType: 'Supplement',
      targetId: sup._id,
      ...reviewForm,
    });
    setReviews((prev) => [data.review, ...prev]);
    setReviewForm({ rating: 5, title: '', comment: '' });
    showToast('Review added!');
  };

  const nf = sup.nutritionFacts || {};

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/supplements"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-[#FF6B00]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Supplements Store
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Image & Batch Card */}
        <div className="space-y-4 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#141414]">
            <img src={sup.images?.[0]} alt={sup.name} className="aspect-square w-full object-cover" />
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-4 text-xs">
            <p className="flex items-center gap-2 font-bold uppercase tracking-wider text-emerald-400">
              <PackageCheck className="h-4 w-4" /> Batch &amp; Authenticity Details
            </p>
            <div className="mt-2.5 space-y-1 text-zinc-300">
              <p><strong>Batch No:</strong> {sup.batchNumber}</p>
              <p><strong>Best Before / Expiry:</strong> {formatDate(sup.expiryDate)}</p>
              <p><strong>Verification:</strong> {sup.authenticityInfo}</p>
            </div>
          </div>
        </div>

        {/* Product Info & Nutrition Facts */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider">
            <span className="font-bold text-[#FF6B00]">{sup.brand}</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400">{sup.categoryGroup}</span>
          </div>

          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase text-white">
            {sup.name}
          </h1>

          <div className="mt-2 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-amber-400">
              <Star className="h-4 w-4 fill-current" />
              <strong className="text-white">{sup.rating}</strong>
              <span className="text-zinc-400">({sup.numReviews} reviews)</span>
            </span>
            <span className={sup.stock > 0 ? 'text-emerald-400' : 'text-red-400'}>
              {sup.stock > 0 ? `In Stock (${sup.stock})` : 'Out of Stock'}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold text-[#FF6B00]">
              {formatINR(sup.finalPrice)}
            </span>
            {sup.discountPercent > 0 && (
              <span className="text-lg text-zinc-500 line-through">{formatINR(sup.price)}</span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{sup.description}</p>

          {/* Flavour & Weight Selectors */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Flavour
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {(sup.availableFlavours?.length ? sup.availableFlavours : [sup.flavour]).map((fl) => (
                  <button
                    key={fl}
                    onClick={() => setSelectedFlavour(fl)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      selectedFlavour === fl
                        ? 'border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]'
                        : 'border-zinc-800 bg-[#181818] text-zinc-300'
                    }`}
                  >
                    {fl}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Pack Weight / Size
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {(sup.availableWeights?.length ? sup.availableWeights : [sup.weight]).map((wt) => (
                  <button
                    key={wt}
                    onClick={() => setSelectedWeight(wt)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      selectedWeight === wt
                        ? 'border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF6B00]'
                        : 'border-zinc-800 bg-[#181818] text-zinc-300'
                    }`}
                  >
                    {wt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-zinc-700 bg-[#181818]">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 py-2.5 text-sm font-bold">
                -
              </button>
              <span className="px-3 text-sm font-bold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(sup.stock || 10, q + 1))} className="px-3.5 py-2.5 text-sm font-bold">
                +
              </button>
            </div>
            <button onClick={handleAdd} disabled={sup.stock <= 0} className="btn-primary flex-1 py-3 text-xs uppercase">
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </button>
          </div>

          {/* Official-Style Nutrition Facts Table */}
          <div className="mt-8 rounded-2xl border border-zinc-700 bg-[#111111] p-5">
            <h2 className="font-display text-2xl font-extrabold uppercase text-white">
              Nutrition Facts (Per Label)
            </h2>
            <p className="text-xs text-zinc-400">
              Serving Size: <strong className="text-white">{nf.servingSize}</strong> • Servings Per
              Container: <strong className="text-white">{nf.servingsPerContainer}</strong>
            </p>

            <div className="mt-4 divide-y divide-zinc-800 border-y border-zinc-700 text-sm">
              {[
                ['Calories', nf.caloriesPerServing],
                ['Protein', nf.proteinPerServing],
                ['Total Carbohydrates', nf.carbsPerServing],
                ['Total Sugars', nf.sugarPerServing],
                ['Total Fat', nf.fatPerServing],
                ['Sodium', nf.sodiumPerServing],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2">
                  <span className="text-zinc-300">{k}</span>
                  <span className="font-bold text-white">{v || '—'}</span>
                </div>
              ))}
            </div>
            {nf.additionalNotes && (
              <p className="mt-2 text-xs text-zinc-400">{nf.additionalNotes}</p>
            )}
          </div>

          {/* Ingredients, Directions, Allergens & Advisory */}
          <div className="mt-6 space-y-4 text-xs">
            <div className="rounded-xl border border-zinc-800 bg-[#141414] p-4">
              <h3 className="font-bold uppercase tracking-wider text-white">Ingredients</h3>
              <p className="mt-1.5 leading-relaxed text-zinc-300">{sup.ingredients}</p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#141414] p-4">
              <h3 className="font-bold uppercase tracking-wider text-white">Directions for Use</h3>
              <p className="mt-1.5 leading-relaxed text-zinc-300">{sup.directionsForUse}</p>
            </div>

            <div className="rounded-xl border border-red-500/40 bg-red-950/20 p-4">
              <h3 className="flex items-center gap-2 font-bold uppercase tracking-wider text-red-400">
                <AlertTriangle className="h-4 w-4" /> Allergen Information
              </h3>
              <p className="mt-1.5 font-medium text-red-200">{sup.allergenInfo}</p>
            </div>

            <div className="rounded-xl border border-zinc-700 bg-[#101010] p-4 text-zinc-400">
              <p className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                <span>{sup.advisoryNotice}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-14 border-t border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-bold uppercase text-white">Customer Reviews</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form onSubmit={submitReview} className="card-surface space-y-3 p-5 lg:col-span-5">
            <h3 className="text-sm font-bold text-white">Share Your Feedback</h3>
            <select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
              className="input-dark"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} Stars</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Headline"
              value={reviewForm.title}
              onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
              className="input-dark"
            />
            <textarea
              required
              rows={3}
              placeholder="Flavour, mixability, and packaging notes..."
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
              <p className="text-sm text-zinc-400">No reviews yet.</p>
            ) : (
              reviews.map((r) => (
                <div key={r._id} className="card-surface p-4">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">{r.userName}</span>
                    <span className="text-zinc-500">{formatDate(r.createdAt)}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-300">{r.comment}</p>
                  <p className="mt-2 flex items-center gap-1 text-[11px] text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> Verified Buyer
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
