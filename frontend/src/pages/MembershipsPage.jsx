import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Crown, QrCode, RefreshCw, Calendar, ShieldCheck } from 'lucide-react';
import api, { formatINR, formatDate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useRazorpayCheckout } from '../hooks/useRazorpayCheckout';
import RazorpayDemoModal from '../components/RazorpayDemoModal';

export default function MembershipsPage() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { launchCheckout, demoModalState } = useRazorpayCheckout();

  const [plans, setPlans] = useState([]);
  const [myMemberships, setMyMemberships] = useState([]);
  const [activeMembership, setActiveMembership] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const planRes = await api.get('/memberships/plans');
      setPlans(planRes.data.plans || []);
      if (isAuthenticated) {
        const myRes = await api.get('/memberships/my');
        setMyMemberships(myRes.data.memberships || []);
        setActiveMembership(myRes.data.activeMembership || null);
      }
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleActivatePlan = async (plan, isRenewal = false) => {
    if (!isAuthenticated) {
      showToast('Please sign in or register to activate a membership.', 'info');
      navigate('/login');
      return;
    }

    try {
      const { data } = await api.post('/memberships/checkout', {
        planId: plan._id,
        renewedFrom: isRenewal && activeMembership ? activeMembership._id : null,
      });

      await launchCheckout({
        paymentOrder: data.paymentOrder,
        title: plan.name,
        description: `${plan.durationLabel} Gym Membership`,
        user,
        onVerify: async (verifyPayload) => {
          const res = await api.post('/memberships/verify', {
            planId: plan._id,
            renewedFrom: isRenewal && activeMembership ? activeMembership._id : null,
            ...verifyPayload,
          });
          showToast(res.data.message);
          await loadData();
        },
      });
    } catch (err) {
      if (err.message !== 'Payment cancelled by user.') {
        showToast(err.response?.data?.message || err.message || 'Activation failed.', 'error');
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <RazorpayDemoModal modalState={demoModalState} />

      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Digital Gym Pass &amp; QR Access
        </p>
        <h1 className="section-title mt-1">GYM MEMBERSHIP PLANS</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Choose your training tier, complete secure online checkout, and immediately receive your
          scannable IRON ELITE digital membership card.
        </p>
      </div>

      {/* Active Digital Membership Card */}
      {isAuthenticated && activeMembership && (
        <div className="mt-8 rounded-2xl border border-[#FF6B00]/50 bg-gradient-to-br from-[#1b1b1b] via-[#121212] to-[#0a0a0a] p-6 shadow-glow">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Active Membership
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase text-white">
                {activeMembership.planName}
              </h2>
              <p className="mt-1 text-sm text-zinc-300">
                Member: <strong className="text-white">{user?.name}</strong> • ID:{' '}
                <code className="text-[#FF6B00]">{activeMembership.memberCode}</code>
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">Start Date</p>
                  <p className="mt-1 text-sm font-bold text-white">
                    {formatDate(activeMembership.startDate)}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">Expiry Date</p>
                  <p className="mt-1 text-sm font-bold text-[#FF6B00]">
                    {formatDate(activeMembership.expiryDate)}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">Status</p>
                  <p className="mt-1 text-sm font-bold uppercase text-emerald-400">
                    {activeMembership.status}
                  </p>
                </div>
              </div>

              {activeMembership.plan && (
                <button
                  onClick={() => handleActivatePlan(activeMembership.plan, true)}
                  className="btn-secondary mt-5 px-5 py-2 text-xs uppercase"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Renew / Extend Plan
                </button>
              )}
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-white p-5 text-black md:col-span-4">
              <QRCodeSVG value={activeMembership.qrPayload} size={156} />
              <p className="mt-3 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-zinc-900">
                <QrCode className="h-4 w-4 text-[#FF6B00]" />
                {activeMembership.memberCode}
              </p>
              <p className="text-[10px] text-zinc-500">Scan at front desk check-in</p>
            </div>
          </div>
        </div>
      )}

      {/* All 4 Plans */}
      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-96 animate-pulse rounded-2xl bg-[#181818]" />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan._id}
              className={`relative flex flex-col rounded-2xl border p-6 transition ${
                plan.isPopular
                  ? 'border-[#FF6B00] bg-gradient-to-b from-[#FF6B00]/15 to-[#181818] shadow-glow'
                  : 'border-zinc-800 bg-[#181818] hover:border-zinc-600'
              }`}
            >
              {plan.isPopular && (
                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-black">
                  <Crown className="h-3 w-3" /> Most Popular
                </span>
              )}

              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B00]">
                {plan.durationLabel}
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-white">
                {plan.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold text-white">
                  {formatINR(plan.price)}
                </span>
                <span className="text-xs text-zinc-400">/ {plan.durationLabel}</span>
              </div>
              <p className="mt-2 text-xs text-zinc-400">{plan.tagline}</p>

              <ul className="mt-5 flex-1 space-y-2.5 border-t border-zinc-800 pt-5 text-xs text-zinc-200">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B00]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleActivatePlan(plan, Boolean(activeMembership))}
                className={`mt-6 w-full py-3 text-xs uppercase tracking-wider ${
                  plan.isPopular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {activeMembership ? 'Switch / Extend Plan' : 'Activate Membership'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Membership History */}
      {isAuthenticated && myMemberships.length > 0 && (
        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold uppercase text-white">
            Membership History
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-800 bg-[#141414]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Member Code</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Start</th>
                  <th className="px-4 py-3">Expiry</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-zinc-200">
                {myMemberships.map((m) => (
                  <tr key={m._id}>
                    <td className="px-4 py-3 font-mono text-[#FF6B00]">{m.memberCode}</td>
                    <td className="px-4 py-3 font-semibold">{m.planName}</td>
                    <td className="px-4 py-3">{formatDate(m.startDate)}</td>
                    <td className="px-4 py-3">{formatDate(m.expiryDate)}</td>
                    <td className="px-4 py-3 font-bold">{formatINR(m.amountPaid)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          m.status === 'active'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-red-500/15 text-red-400'
                        }`}
                      >
                        <Calendar className="h-3 w-3" /> {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
