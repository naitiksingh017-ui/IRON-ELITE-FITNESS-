const Razorpay = require('razorpay');
const crypto = require('crypto');

const isRazorpayConfigured = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  return (
    Boolean(keyId) &&
    Boolean(keySecret) &&
    !keyId.includes('your_key_id') &&
    !keySecret.includes('your_razorpay')
  );
};

const getRazorpayInstance = () => {
  if (!isRazorpayConfigured()) {
    return null;
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

/**
 * Verifies a Razorpay payment signature using HMAC-SHA256.
 * In demo test-mode (when real Razorpay keys are not configured),
 * verifies against the demo secret if the order ID uses the `order_demo_` prefix.
 */
const verifyRazorpaySignature = ({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) => {
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return false;
  }

  const isDemoOrder = razorpay_order_id.startsWith('order_demo_') && !isRazorpayConfigured();
  const secret = isDemoOrder
    ? process.env.JWT_SECRET || 'iron_elite_demo_payment_secret'
    : process.env.RAZORPAY_KEY_SECRET;

  if (!secret) return false;

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'utf8'),
      Buffer.from(razorpay_signature, 'utf8')
    );
  } catch {
    return false;
  }
};

const createDemoSignature = (orderId, paymentId) => {
  const secret = process.env.JWT_SECRET || 'iron_elite_demo_payment_secret';
  return crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
};

module.exports = {
  isRazorpayConfigured,
  getRazorpayInstance,
  verifyRazorpaySignature,
  createDemoSignature,
};
