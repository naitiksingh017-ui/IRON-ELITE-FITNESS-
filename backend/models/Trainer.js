const mongoose = require('mongoose');

const availabilitySlotSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: true,
    },
    slots: [{ type: String, required: true }],
  },
  { _id: false }
);

const trainingPackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sessionsCount: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
  },
  { _id: true }
);

const trainerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Trainer name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    photo: {
      type: String,
      required: true,
    },
    experienceYears: {
      type: Number,
      required: true,
      min: 0,
    },
    qualifications: [{ type: String, required: true }],
    specialization: [{ type: String, required: true }],
    bio: {
      type: String,
      required: true,
      trim: true,
    },
    availability: [availabilitySlotSchema],
    trainingPackages: [trainingPackageSchema],
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 12,
      min: 0,
    },
    hourlyRate: {
      type: Number,
      default: 1200,
      min: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'Trainers',
  }
);

trainerSchema.index({ specialization: 1, isActive: 1 });

module.exports = mongoose.model('Trainer', trainerSchema);
