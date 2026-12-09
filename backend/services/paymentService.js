const crypto = require('crypto');
const Payment = require('../models/Payment');
const {
  isRazorpayConfigured,
  getRazorpayInstance,
  verifyRazorpaySignature,
  createDemoSignature,
} = require('../config/razorpay');

/**
 * Creates a Razorpay order (or a secure HMAC-signed Razorpay Test-Mode demo order
 * when live/test Razorpay merchant keys are not configured in .env).
 */
const createPaymentOrder = async ({ userId, amountInINR, purpose, metadata = {} }) => {
  const amountPaise = Math.round(Number(amountInINR) * 100);
  if (!Number.isFinite(amountPaise) || amountPaise <= 0) {
    throw new Error('Payment amount must be greater than zero.');
  }

  const razorpay = getRazorpayInstance();
  let razorpayOrderId;
  let gateway = 'razorpay_demo';

  if (razorpay && isRazorpayConfigured()) {
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: `ief_${purpose}_${Date.now()}`,
      notes: { purpose, userId: String(userId) },
    });
    razorpayOrderId = order.id;
    gateway = 'razorpay';
  } else {
    razorpayOrderId = `order_demo_${crypto.randomBytes(8).toString('hex')}`;
    gateway = 'razorpay_demo';
  }

  const paymentDoc = await Payment.create({
    user: userId,
    purpose,
    amount: Number(amountInINR),
    currency: 'INR',
    gateway,
    razorpayOrderId,
    status: 'created',
    metadata,
  });

  return {
    paymentRecordId: paymentDoc._id,
    razorpayOrderId,
    amountPaise,
    amountInINR: Number(amountInINR),
    currency: 'INR',
    gateway,
    keyId: isRazorpayConfigured() ? process.env.RAZORPAY_KEY_ID : 'rzp_test_demo_mode',
    demoMode: gateway === 'razorpay_demo',
  };
};

/**
 * Verifies Razorpay signature on the backend and marks the Payment record verified.
 * Supports test-mode client confirmation when demoMode is active.
 */
const verifyAndCompletePayment = async ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
  simulateDemoSuccess = false,
}) => {
  const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });
  if (!payment) {
    throw new Error('Payment order record not found.');
  }

  if (payment.status === 'verified') {
    return payment;
  }

  let effectivePaymentId = razorpay_payment_id;
  let effectiveSignature = razorpay_signature;

  if (simulateDemoSuccess && payment.gateway === 'razorpay_demo') {
    effectivePaymentId = effectivePaymentId || `pay_demo_${crypto.randomBytes(6).toString('hex')}`;
    effectiveSignature = createDemoSignature(razorpay_order_id, effectivePaymentId);
  }

  const isValid = verifyRazorpaySignature({
    razorpay_order_id,
    razorpay_payment_id: effectivePaymentId,
    razorpay_signature: effectiveSignature,
  });

  if (!isValid) {
    payment.status = 'failed';
    await payment.save();
    throw new Error('Payment signature verification failed.');
  }

  payment.razorpayPaymentId = effectivePaymentId;
  payment.razorpaySignature = effectiveSignature;
  payment.status = 'verified';
  await payment.save();

  return payment;
};

module.exports = { createPaymentOrder, verifyAndCompletePayment };
