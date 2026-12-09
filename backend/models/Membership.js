const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MembershipPlan',
      required: true,
    },
    planName: { type: String, required: true },
    durationMonths: { type: Number, required: true },
    amountPaid: { type: Number, required: true, min: 0 },
    memberCode: {
      type: String,
      required: true,
      unique: true,
    },
    qrPayload: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'expired', 'cancelled', 'pending'],
      default: 'active',
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
    },
    renewedFrom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Membership',
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'Memberships',
  }
);

membershipSchema.index({ user: 1, status: 1, expiryDate: -1 });

module.exports = mongoose.model('Membership', membershipSchema);
