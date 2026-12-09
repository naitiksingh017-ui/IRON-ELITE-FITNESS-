import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Star, ShieldCheck } from 'lucide-react';
import { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function SupplementCard({ supplement }) {
  const { isAuthenticated, isInWishlist, toggleWishlist } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const wishlisted = isInWishlist('Supplement', supplement._id);

  const handleAdd = async () => {
    if (!isAuthenticated) {
      showToast('Please sign in to add supplements to your cart.', 'info');
      navigate('/login');
      return;
    }
    try {
      await addToCart({
        itemType: 'Supplement',
        productId: supplement._id,
        quantity: 1,
        variantLabel: `${supplement.flavour} • ${supplement.weight}`,
      });
      showToast(`${supplement.name} added to cart.`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not add to cart.', 'error');
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      showToast('Sign in to save supplements to your wishlist.', 'info');
      navigate('/login');
      return;
    }
    await toggleWishlist('Supplement', supplement._id);
    showToast(wishlisted ? 'Removed from wishlist.' : 'Saved to wishlist.');
  };

  return (
    <div className="card-surface group flex flex-col overflow-hidden hover:border-[#FF6B00]/60">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#101010]">
        <img
          src={supplement.images?.[0]}
          alt={supplement.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {supplement.discountPercent > 0 && (
            <span className="rounded-md bg-[#FF6B00] px-2 py-0.5 text-[11px] font-bold text-black">
              {supplement.discountPercent}% OFF
            </span>
          )}
          <span className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 backdrop-blur">
            {supplement.nutritionFacts?.proteinPerServing} Protein
          </span>
        </div>
        <button
          onClick={handleWishlist}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition ${
            wishlisted
              ? 'border-[#FF6B00] bg-[#FF6B00] text-black'
              : 'border-zinc-700 bg-black/60 text-white hover:border-[#FF6B00] hover:text-[#FF6B00]'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
          <span className="font-semibold text-[#FF6B00]">{supplement.brand}</span>
          <span className="text-zinc-400">{supplement.proteinType}</span>
        </div>

        <Link
          to={`/supplements/${supplement._id}`}
          className="mt-1.5 line-clamp-2 text-base font-bold text-white transition hover:text-[#FF6B00]"
        >
          {supplement.name}
        </Link>

        <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-zinc-300">
          <span className="rounded bg-zinc-900 px-2 py-0.5">{supplement.flavour}</span>
          <span className="rounded bg-zinc-900 px-2 py-0.5">{supplement.weight}</span>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-amber-400">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="font-semibold text-white">{supplement.rating}</span>
            <span className="text-zinc-500">({supplement.numReviews})</span>
          </div>
          <span className="flex items-center gap-1 text-[11px] text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Batch Verified
          </span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-2xl font-extrabold text-white">
            {formatINR(supplement.finalPrice)}
          </span>
          {supplement.discountPercent > 0 && (
            <span className="text-xs text-zinc-500 line-through">
              {formatINR(supplement.price)}
            </span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link to={`/supplements/${supplement._id}`} className="btn-secondary px-3 py-2 text-xs">
            Nutrition Label
          </Link>
          <button
            onClick={handleAdd}
            disabled={supplement.stock <= 0}
            className="btn-primary px-3 py-2 text-xs"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
