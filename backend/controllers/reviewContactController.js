const Review = require('../models/Review');
const ContactMessage = require('../models/ContactMessage');
const Coupon = require('../models/Coupon');
const Product = require('../models/Product');
const Supplement = require('../models/Supplement');
const { asyncHandler } = require('../middleware/errorMiddleware');

exports.getReviews = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.query;
  const query = {};
  if (targetType) query.targetType = targetType;
  if (targetId) query.targetId = targetId;

  const reviews = await Review.find(query).sort({ createdAt: -1 }).limit(50);
  res.json({ success: true, reviews });
});

exports.createReview = asyncHandler(async (req, res) => {
  const { targetType, targetId, rating, title, comment } = req.body;

  const review = await Review.create({
    user: req.user._id,
    userName: req.user.name,
    targetType,
    targetId: targetId || null,
    rating: Number(rating),
    title: title || '',
    comment,
    isVerifiedPurchase: true,
  });

  if (targetId && (targetType === 'Product' || targetType === 'Supplement')) {
    const Model = targetType === 'Supplement' ? Supplement : Product;
    const allReviews = await Review.find({ targetType, targetId });
    const avg =
      allReviews.reduce((acc, r) => acc + r.rating, 0) / Math.max(1, allReviews.length);
    await Model.findByIdAndUpdate(targetId, {
      rating: Number(avg.toFixed(1)),
      numReviews: allReviews.length,
    });
  }

  res.status(201).json({ success: true, review });
});

exports.submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message, type } = req.body;
  const doc = await ContactMessage.create({
    name: name || 'Subscriber',
    email,
    phone: phone || '',
    subject: subject || 'Newsletter Subscription',
    message: message || 'Subscribed to IRON ELITE FITNESS newsletter.',
    type: type || 'enquiry',
  });

  res.status(201).json({
    success: true,
    message:
      type === 'newsletter'
        ? 'Subscribed to IRON ELITE FITNESS updates!'
        : 'Your enquiry has been received. Our team will respond shortly.',
    contact: doc,
  });
});

exports.getContactMessages = asyncHandler(async (_req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json({ success: true, messages });
});

exports.updateContactStatus = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;
  const doc = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status, adminNotes },
    { new: true }
  );
  if (!doc) {
    return res.status(404).json({ success: false, message: 'Message not found.' });
  }
  res.json({ success: true, contact: doc });
});

exports.getCoupons = asyncHandler(async (_req, res) => {
  const coupons = await Coupon.find({ isActive: true }).sort({ createdAt: -1 });
  res.json({ success: true, coupons });
});

exports.createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json({ success: true, coupon });
});
