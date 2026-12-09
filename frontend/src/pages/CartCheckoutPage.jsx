import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Tag,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useRazorpayCheckout } from '../hooks/useRazorpayCheckout';
import RazorpayDemoModal from '../components/RazorpayDemoModal';

export default function CartCheckoutPage() {
  const { user, isAuthenticated } = useAuth();
  const {
    cart,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    fetchCart,
  } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { launchCheckout, demoModalState } = useRazorpayCheckout();

  const [couponInput, setCouponInput] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
  });

  useEffect(() => {
    if (user) {
      const def = user.addresses?.[0];
      setAddress({
        fullName: def?.fullName || user.name || '',
        phone: def?.phone || user.phone || '',
        street: def?.street || '',
        city: def?.city || '',
        state: def?.state || '',
        postalCode: def?.postalCode || '',
        country: def?.country || 'India',
      });
    }
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#FF6B00]" />
        <h1 className="mt-4 font-display text-3xl font-extrabold uppercase">Sign In to View Cart</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Your cart, coupons, and order tracking are securely tied to your IRON ELITE account.
        </p>
        <Link to="/login" className="btn-primary mt-6 px-7 py-3 text-xs uppercase">
          Sign In <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="card-surface border-emerald-500/40 p-8 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
          <h1 className="mt-4 font-display text-4xl font-extrabold uppercase text-white">
            Order Confirmed!
          </h1>
          <p className="mt-2 text-sm text-zinc-300">
            Order Number: <strong className="text-[#FF6B00]">{confirmedOrder.orderNumber}</strong>
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Total Paid: <strong className="text-white">{formatINR(confirmedOrder.totalAmount)}</strong>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="btn-primary px-6 py-2.5 text-xs uppercase">
              Track in Dashboard
            </Link>
            <Link to="/equipment" className="btn-secondary px-6 py-2.5 text-xs uppercase">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    try {
      const res = await applyCoupon(couponInput.trim());
      showToast(res.message);
      setCouponInput('');
    } catch (err) {
      showToast(err.response?.data?.message || 'Invalid coupon.', 'error');
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/shop/orders/checkout', { shippingAddress: address });

      await launchCheckout({
        paymentOrder: data.paymentOrder,
        title: 'Store Order Checkout',
        description: `${cart.items.length} item(s) • IRON ELITE FITNESS`,
        user,
        onVerify: async (verifyPayload) => {
          const res = await api.post('/shop/orders/verify', {
            shippingAddress: address,
            ...verifyPayload,
          });
          setConfirmedOrder(res.data.order);
          await fetchCart();
          showToast(res.data.message);
        },
      });
    } catch (err) {
      if (err.message !== 'Payment cancelled by user.') {
        showToast(err.response?.data?.message || err.message || 'Checkout failed.', 'error');
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <RazorpayDemoModal modalState={demoModalState} />

      <div className="border-b border-zinc-800 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Secure Checkout
        </p>
        <h1 className="section-title mt-1">SHOPPING CART</h1>
      </div>

      {cart.items.length === 0 ? (
        <div className="card-surface mt-10 p-12 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-zinc-600" />
          <p className="mt-4 text-lg font-bold text-white">Your cart is currently empty.</p>
          <p className="mt-1 text-sm text-zinc-400">
            Explore commercial gym gear and batch-verified sports nutrition.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/equipment" className="btn-primary px-6 py-2.5 text-xs uppercase">
              Browse Equipment
            </Link>
            <Link to="/supplements" className="btn-secondary px-6 py-2.5 text-xs uppercase">
              Browse Supplements
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-7">
            {cart.items.map((item) => (
              <div
                key={item._id}
                className="card-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6B00]">
                    {item.itemType} {item.brand ? `• ${item.brand}` : ''}
                  </span>
                  <h3 className="text-sm font-bold text-white">{item.name}</h3>
                  {item.variantLabel && (
                    <p className="mt-0.5 text-xs text-zinc-400">{item.variantLabel}</p>
                  )}
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {formatINR(item.unitPrice)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center rounded-lg border border-zinc-700 bg-[#0d0d0d]">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="px-3 py-1.5 text-sm font-bold hover:text-[#FF6B00]"
                    >
                      -
                    </button>
                    <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="px-3 py-1.5 text-sm font-bold hover:text-[#FF6B00]"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item._id)}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-red-950/30 hover:text-red-400"
                    title="Remove Item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            {/* Coupon Bar */}
            <div className="card-surface p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                <Tag className="h-4 w-4 text-[#FF6B00]" /> Apply Promo Code
              </p>
              <p className="mt-1 text-[11px] text-zinc-400">
                Try demo codes: <code className="text-[#FF6B00]">IRON10</code>,{' '}
                <code className="text-[#FF6B00]">ELITE500</code>, or{' '}
                <code className="text-[#FF6B00]">WELCOME15</code>
              </p>
              {cart.couponCode ? (
                <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-500/40 bg-emerald-950/20 px-3.5 py-2 text-xs text-emerald-300">
                  <span>
                    Applied: <strong>{cart.couponCode}</strong> (-{formatINR(cart.discountAmount)})
                  </span>
                  <button onClick={removeCoupon} className="text-zinc-300 hover:text-white">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code"
                    className="input-dark flex-1 uppercase"
                  />
                  <button type="submit" className="btn-secondary px-5 py-2 text-xs uppercase">
                    Apply
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Summary & Shipping Address */}
          <form onSubmit={handleCheckout} className="space-y-6 lg:col-span-5">
            <div className="card-surface p-6">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Shipping Address
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="input-dark sm:col-span-2"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="input-dark sm:col-span-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address / Apartment"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="input-dark sm:col-span-2"
                />
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="input-dark"
                />
                <input
                  type="text"
                  required
                  placeholder="State"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="input-dark"
                />
                <input
                  type="text"
                  required
                  placeholder="PIN Code"
                  value={address.postalCode}
                  onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                  className="input-dark"
                />
                <input
                  type="text"
                  required
                  placeholder="Country"
                  value={address.country}
                  onChange={(e) => setAddress({ ...address, country: e.target.value })}
                  className="input-dark"
                />
              </div>
            </div>

            <div className="card-surface p-6">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Order Summary
              </h2>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-300">
                  <span>Subtotal</span>
                  <span>{formatINR(cart.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({cart.couponCode})</span>
                    <span>-{formatINR(cart.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-300">
                  <span>Delivery Charge</span>
                  <span>
                    {cart.deliveryCharge === 0 ? (
                      <span className="text-emerald-400">FREE</span>
                    ) : (
                      formatINR(cart.deliveryCharge)
                    )}
                  </span>
                </div>
                <div className="flex justify-between border-t border-zinc-800 pt-3 font-display text-2xl font-extrabold text-white">
                  <span>Total</span>
                  <span className="text-[#FF6B00]">{formatINR(cart.totalAmount)}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary mt-6 w-full py-3.5 text-xs uppercase">
                <ShieldCheck className="h-4 w-4" /> Pay Securely with Razorpay
              </button>
              <p className="mt-2.5 text-center text-[11px] text-zinc-500">
                Free delivery on orders ₹2,999+. Verified on backend via HMAC-SHA256.
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
