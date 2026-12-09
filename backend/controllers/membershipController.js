const QRCode = require('qrcode');
const MembershipPlan = require('../models/MembershipPlan');
const Membership = require('../models/Membership');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { slugify } = require('../utils/generateCode');
const { createPaymentOrder, verifyAndCompletePayment } = require('../services/paymentService');
const { syncExpiredMemberships, activateUserMembership } = require('../services/membershipService');

exports.getPlans = asyncHandler(async (_req, res) => {
  const plans = await MembershipPlan.find({ isActive: true }).sort({ tierOrder: 1, price: 1 });
  res.json({ success: true, plans });
});

exports.createPlan = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = `${slugify(payload.name)}-${Date.now().toString().slice(-3)}`;
  const plan = await MembershipPlan.create(payload);
  res.status(201).json({ success: true, plan });
});

exports.updatePlan = asyncHandler(async (req, res) => {
  const plan = await MembershipPlan.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!plan) {
    return res.status(404).json({ success: false, message: 'Membership plan not found.' });
  }
  res.json({ success: true, plan });
});

exports.deletePlan = asyncHandler(async (req, res) => {
  const plan = await MembershipPlan.findByIdAndDelete(req.params.id);
  if (!plan) {
    return res.status(404).json({ success: false, message: 'Membership plan not found.' });
  }
  res.json({ success: true, message: 'Membership plan deleted.' });
});

exports.createMembershipCheckout = asyncHandler(async (req, res) => {
  const { planId, renewedFrom } = req.body;
  const plan = await MembershipPlan.findById(planId);
  if (!plan || !plan.isActive) {
    return res.status(404).json({ success: false, message: 'Membership plan not found.' });
  }

  const paymentOrder = await createPaymentOrder({
    userId: req.user._id,
    amountInINR: plan.price,
    purpose: 'membership',
    metadata: { planId: plan._id, planName: plan.name, renewedFrom: renewedFrom || null },
  });

  res.json({
    success: true,
    plan,
    paymentOrder,
  });
});

exports.verifyMembershipPayment = asyncHandler(async (req, res) => {
  const {
    planId,
    renewedFrom,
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

  const { membership, qrDataUrl } = await activateUserMembership({
    user: req.user,
    planId,
    paymentId: payment._id,
    renewedFrom,
  });

  payment.referenceId = membership._id;
  await payment.save();

  res.status(201).json({
    success: true,
    message: `${membership.planName} activated successfully!`,
    membership,
    qrDataUrl,
  });
});

exports.getMyMemberships = asyncHandler(async (req, res) => {
  await syncExpiredMemberships(req.user._id);
  const memberships = await Membership.find({ user: req.user._id })
    .populate('plan')
    .sort({ createdAt: -1 });

  const enriched = await Promise.all(
    memberships.map(async (m) => {
      const qrDataUrl = await QRCode.toDataURL(m.qrPayload, {
        color: { dark: '#080808', light: '#FFFFFF' },
        width: 220,
      });
      return { ...m.toObject(), qrDataUrl };
    })
  );

  const activeMembership = enriched.find((m) => m.status === 'active') || null;
  res.json({ success: true, activeMembership, memberships: enriched });
});

exports.getAllMemberships = asyncHandler(async (_req, res) => {
  await syncExpiredMemberships();
  const memberships = await Membership.find()
    .populate('user', 'name email phone')
    .populate('plan', 'name price durationLabel')
    .sort({ createdAt: -1 });
  res.json({ success: true, memberships });
});
