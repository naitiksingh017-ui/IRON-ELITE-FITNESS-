const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Supplement = require('../models/Supplement');
const Coupon = require('../models/Coupon');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { generateOrderNumber } = require('../utils/generateCode');
const { createPaymentOrder, verifyAndCompletePayment } = require('../services/paymentService');

const FREE_SHIPPING_THRESHOLD = 2999;
const STANDARD_DELIVERY_CHARGE = 149;

const computeCartTotals = async (cart) => {
  const subtotal = cart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  let discountAmount = 0;
  let couponCode = cart.couponCode;

  if (couponCode && subtotal > 0) {
    const coupon = await Coupon.findOne({
      code: couponCode.toUpperCase(),
      isActive: true,
      expiresAt: { $gt: new Date() },
    });

    if (coupon && subtotal >= coupon.minOrderAmount && coupon.usedCount < coupon.usageLimit) {
      if (coupon.discountType === 'percentage') {
        discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
        if (coupon.maxDiscountAmount) {
          discountAmount = Math.min(discountAmount, coupon.maxDiscountAmount);
        }
      } else {
        discountAmount = Math.min(coupon.discountValue, subtotal);
      }
    } else {
      couponCode = null;
      cart.couponCode = null;
    }
  }

  const netAfterDiscount = Math.max(0, subtotal - discountAmount);
  const deliveryCharge =
    netAfterDiscount === 0 || netAfterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_CHARGE;
  const totalAmount = netAfterDiscount + deliveryCharge;

  cart.discountAmount = discountAmount;
  await cart.save();

  return {
    items: cart.items,
    subtotal,
    couponCode,
    discountAmount,
    deliveryCharge,
    totalAmount,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
  };
};

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

exports.getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const summary = await computeCartTotals(cart);
  res.json({ success: true, cart: summary });
});

exports.addToCart = asyncHandler(async (req, res) => {
  const { itemType, productId, quantity = 1, variantLabel = '' } = req.body;
  const qty = Math.max(1, Number(quantity) || 1);

  const Model = itemType === 'Supplement' ? Supplement : Product;
  const item = await Model.findById(productId);
  if (!item || !item.isActive) {
    return res.status(404).json({ success: false, message: 'Product not found.' });
  }
  if (item.stock < qty) {
    return res.status(400).json({ success: false, message: 'Insufficient stock available.' });
  }

  const cart = await getOrCreateCart(req.user._id);
  const resolvedVariant =
    variantLabel ||
    (itemType === 'Supplement' ? `${item.flavour} • ${item.weight}` : item.category);

  const existing = cart.items.find(
    (ci) =>
      String(ci.productRef) === String(item._id) &&
      ci.itemType === (itemType === 'Supplement' ? 'Supplement' : 'Product') &&
      ci.variantLabel === resolvedVariant
  );

  if (existing) {
    existing.quantity = Math.min(item.stock, existing.quantity + qty);
    existing.unitPrice = item.finalPrice;
  } else {
    cart.items.push({
      itemType: itemType === 'Supplement' ? 'Supplement' : 'Product',
      productRef: item._id,
      name: item.name,
      brand: item.brand,
      image: item.images?.[0] || '',
      variantLabel: resolvedVariant,
      unitPrice: item.finalPrice,
      quantity: qty,
    });
  }

  await cart.save();
  const summary = await computeCartTotals(cart);
  res.json({ success: true, message: `${item.name} added to cart.`, cart: summary });
});

exports.updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await getOrCreateCart(req.user._id);
  const cartItem = cart.items.id(req.params.itemId);

  if (!cartItem) {
    return res.status(404).json({ success: false, message: 'Cart item not found.' });
  }

  const qty = Number(quantity);
  if (qty <= 0) {
    cartItem.deleteOne();
  } else {
    cartItem.quantity = Math.min(50, qty);
  }

  await cart.save();
  const summary = await computeCartTotals(cart);
  res.json({ success: true, cart: summary });
});

exports.removeCartItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const cartItem = cart.items.id(req.params.itemId);
  if (cartItem) {
    cartItem.deleteOne();
    await cart.save();
  }
  const summary = await computeCartTotals(cart);
  res.json({ success: true, cart: summary });
});

exports.clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  cart.couponCode = null;
  cart.discountAmount = 0;
  await cart.save();
  const summary = await computeCartTotals(cart);
  res.json({ success: true, cart: summary });
});

exports.applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ success: false, message: 'Coupon code is required.' });
  }

  const cart = await getOrCreateCart(req.user._id);
  const subtotal = cart.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  const coupon = await Coupon.findOne({
    code: code.trim().toUpperCase(),
    isActive: true,
    expiresAt: { $gt: new Date() },
  });

  if (!coupon) {
    return res.status(404).json({ success: false, message: 'Invalid or expired discount code.' });
  }
  if (subtotal < coupon.minOrderAmount) {
    return res.status(400).json({
      success: false,
      message: `Minimum order of ₹${coupon.minOrderAmount.toLocaleString('en-IN')} required for ${coupon.code}.`,
    });
  }

  cart.couponCode = coupon.code;
  await cart.save();
  const summary = await computeCartTotals(cart);
  res.json({ success: true, message: `Coupon ${coupon.code} applied!`, cart: summary });
});

exports.removeCoupon = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.couponCode = null;
  cart.discountAmount = 0;
  await cart.save();
  const summary = await computeCartTotals(cart);
  res.json({ success: true, cart: summary });
});

exports.createOrderCheckout = asyncHandler(async (req, res) => {
  const { shippingAddress } = req.body;
  if (
    !shippingAddress ||
    !shippingAddress.fullName ||
    !shippingAddress.phone ||
    !shippingAddress.street ||
    !shippingAddress.city ||
    !shippingAddress.state ||
    !shippingAddress.postalCode
  ) {
    return res.status(400).json({ success: false, message: 'Complete shipping address is required.' });
  }

  const cart = await getOrCreateCart(req.user._id);
  if (cart.items.length === 0) {
    return res.status(400).json({ success: false, message: 'Your shopping cart is empty.' });
  }

  const summary = await computeCartTotals(cart);

  // Verify stock before creating payment order
  for (const item of cart.items) {
    const Model = item.itemType === 'Supplement' ? Supplement : Product;
    const doc = await Model.findById(item.productRef);
    if (!doc || doc.stock < item.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${item.name}.`,
      });
    }
  }

  const paymentOrder = await createPaymentOrder({
    userId: req.user._id,
    amountInINR: summary.totalAmount,
    purpose: 'order',
    metadata: { itemCount: cart.items.length, couponCode: summary.couponCode },
  });

  res.json({
    success: true,
    summary,
    paymentOrder,
  });
});

exports.verifyOrderPayment = asyncHandler(async (req, res) => {
  const {
    shippingAddress,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    simulateDemoSuccess,
  } = req.body;

  const payment = await verifyAndCompletePayment({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    simulateDemoSuccess: Boolean(simulateDemoSuccess),
  });

  const cart = await getOrCreateCart(req.user._id);
  if (cart.items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty.' });
  }

  const summary = await computeCartTotals(cart);

  // Decrement inventory & increment soldCount
  for (const item of cart.items) {
    const Model = item.itemType === 'Supplement' ? Supplement : Product;
    await Model.findByIdAndUpdate(item.productRef, {
      $inc: { stock: -item.quantity, soldCount: item.quantity },
    });
  }

  if (summary.couponCode) {
    await Coupon.findOneAndUpdate(
      { code: summary.couponCode },
      { $inc: { usedCount: 1 } }
    );
  }

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: req.user._id,
    items: cart.items.map((i) => ({
      itemType: i.itemType,
      productRef: i.productRef,
      name: i.name,
      image: i.image,
      variantLabel: i.variantLabel,
      unitPrice: i.unitPrice,
      quantity: i.quantity,
    })),
    shippingAddress,
    subtotal: summary.subtotal,
    discountCode: summary.couponCode,
    discountAmount: summary.discountAmount,
    deliveryCharge: summary.deliveryCharge,
    totalAmount: summary.totalAmount,
    paymentMethod: payment.gateway,
    paymentStatus: 'paid',
    orderStatus: 'confirmed',
    paymentId: payment._id,
    trackingSteps: [
      { status: 'placed', message: 'Order received and payment verified securely' },
      { status: 'confirmed', message: 'Confirmed by Iron Elite Fulfillment Center' },
    ],
  });

  payment.referenceId = order._id;
  await payment.save();

  // Clear cart after successful order
  cart.items = [];
  cart.couponCode = null;
  cart.discountAmount = 0;
  await cart.save();

  res.status(201).json({
    success: true,
    message: `Order ${order.orderNumber} confirmed!`,
    order,
  });
});

exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

exports.getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email phone');
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }
  if (String(order.user._id) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Access denied.' });
  }
  res.json({ success: true, order });
});

exports.getAllOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus, message } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  order.orderStatus = orderStatus;
  order.trackingSteps.push({
    status: orderStatus,
    message: message || `Order status updated to ${orderStatus}`,
  });
  await order.save();

  res.json({ success: true, order });
});

exports.getMyPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, payments });
});
