const mongoose = require('mongoose');

const membershipPlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Plan name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    durationMonths: {
      type: Number,
      required: true,
      min: 1,
    },
    durationLabel: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    tagline: {
      type: String,
      default: '',
    },
    features: [{ type: String, required: true }],
    isPopular: {
      type: Boolean,
      default: false,
    },
    tierOrder: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'MembershipPlans',
  }
);

membershipPlanSchema.index({ tierOrder: 1 });

module.exports = mongoose.model('MembershipPlan', membershipPlanSchema);
