const QRCode = require('qrcode');
const Membership = require('../models/Membership');
const MembershipPlan = require('../models/MembershipPlan');
const { generateMemberCode } = require('../utils/generateCode');

/**
 * Automatically updates any active memberships whose expiryDate has passed.
 */
const syncExpiredMemberships = async (userId = null) => {
  const filter = {
    status: 'active',
    expiryDate: { $lt: new Date() },
  };
  if (userId) filter.user = userId;
  await Membership.updateMany(filter, { $set: { status: 'expired' } });
};

/**
 * Activates or renews a membership for a user after payment verification.
 */
const activateUserMembership = async ({ user, planId, paymentId, renewedFrom = null }) => {
  const plan = await MembershipPlan.findById(planId);
  if (!plan || !plan.isActive) {
    throw new Error('Selected membership plan is unavailable.');
  }

  await syncExpiredMemberships(user._id);

  // If user already has an active membership and this is a renewal, start after current expiry
  const existingActive = await Membership.findOne({
    user: user._id,
    status: 'active',
  }).sort({ expiryDate: -1 });

  const startDate =
    existingActive && existingActive.expiryDate > new Date()
      ? new Date(existingActive.expiryDate)
      : new Date();

  const expiryDate = new Date(startDate);
  expiryDate.setMonth(expiryDate.getMonth() + plan.durationMonths);

  const memberCode = generateMemberCode();
  const qrPayload = JSON.stringify({
    brand: 'IRON ELITE FITNESS',
    memberCode,
    memberName: user.name,
    plan: plan.name,
    validUntil: expiryDate.toISOString().slice(0, 10),
  });

  const membership = await Membership.create({
    user: user._id,
    plan: plan._id,
    planName: plan.name,
    durationMonths: plan.durationMonths,
    amountPaid: plan.price,
    memberCode,
    qrPayload,
    startDate,
    expiryDate,
    status: 'active',
    paymentId,
    renewedFrom: renewedFrom || (existingActive ? existingActive._id : null),
  });

  const qrDataUrl = await QRCode.toDataURL(qrPayload, {
    color: { dark: '#080808', light: '#FFFFFF' },
    width: 240,
  });

  return { membership, qrDataUrl };
};

module.exports = { syncExpiredMemberships, activateUserMembership };
