import React, { useState } from 'react';
import { ShieldCheck, CreditCard, Smartphone, CheckCircle2, X } from 'lucide-react';
import { formatINR } from '../services/api';

export default function RazorpayDemoModal({ modalState }) {
  const [processing, setProcessing] = useState(false);

  if (!modalState) return null;

  const { paymentOrder, title, description, user, onConfirm, onCancel } = modalState;

  const handlePay = async () => {
    setProcessing(true);
    try {
      await onConfirm();
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-zinc-700 bg-[#141414] shadow-2xl">
        <div className="flex items-center justify-between bg-[#FF6B00] px-5 py-4 text-black">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest opacity-80">
              Razorpay Test Mode Gateway
            </p>
            <h3 className="font-display text-2xl font-extrabold uppercase">IRON ELITE FITNESS</h3>
          </div>
          <button
            onClick={onCancel}
            disabled={processing}
            className="rounded-lg p-1 text-black/70 hover:bg-black/10 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="rounded-xl border border-zinc-800 bg-[#0b0b0b] p-4">
            <p className="text-xs uppercase tracking-wider text-zinc-400">{title}</p>
            <p className="mt-1 text-sm text-zinc-200">{description}</p>
            <div className="mt-3 flex items-baseline justify-between border-t border-zinc-800 pt-3">
              <span className="text-xs text-zinc-400">Amount Payable</span>
              <span className="font-display text-3xl font-extrabold text-[#FF6B00]">
                {formatINR(paymentOrder.amountInINR)}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-zinc-400">
            <div className="flex items-center justify-between">
              <span>Customer</span>
              <span className="font-medium text-white">{user?.name || 'Member'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Order Reference</span>
              <span className="font-mono text-zinc-300">{paymentOrder.razorpayOrderId}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="flex items-center gap-2 rounded-lg border border-[#FF6B00]/50 bg-[#FF6B00]/10 p-3 text-xs font-semibold text-white">
              <Smartphone className="h-4 w-4 text-[#FF6B00]" />
              UPI / QR Test
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#181818] p-3 text-xs font-semibold text-zinc-300">
              <CreditCard className="h-4 w-4 text-zinc-400" />
              Test Card
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-[11px] text-emerald-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Backend cryptographic HMAC-SHA256 verification will validate this test transaction
              before activating your order, membership, or session.
            </span>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={onCancel} disabled={processing} className="btn-secondary flex-1 py-2.5 text-sm">
              Cancel
            </button>
            <button onClick={handlePay} disabled={processing} className="btn-primary flex-1 py-2.5 text-sm">
              <CheckCircle2 className="h-4 w-4" />
              {processing ? 'Verifying...' : 'Simulate Success'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
