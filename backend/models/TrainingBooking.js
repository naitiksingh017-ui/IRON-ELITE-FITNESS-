const mongoose = require('mongoose');

const trainingBookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
      required: true,
    },
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TrainingProgram',
      default: null,
    },
    packageName: {
      type: String,
      default: 'Single Personal Training Session',
    },
    sessionDate: {
      type: Date,
      required: [true, 'Session date is required'],
    },
    timeSlot: {
      type: String,
      required: [true, 'Time slot is required'],
    },
    goals: {
      type: String,
      trim: true,
      default: '',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['confirmed', 'rescheduled', 'cancelled', 'completed'],
      default: 'confirmed',
    },
    paymentStatus: {
      type: String,
      enum: ['paid', 'pending', 'refunded'],
      default: 'paid',
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
    },
    rescheduleHistory: [
      {
        previousDate: Date,
        previousSlot: String,
        changedAt: { type: Date, default: Date.now },
        reason: String,
      },
    ],
  },
  {
    timestamps: true,
    collection: 'TrainingBookings',
  }
);

trainingBookingSchema.index({ user: 1, sessionDate: 1 });
trainingBookingSchema.index({ trainer: 1, sessionDate: 1, timeSlot: 1 });

module.exports = mongoose.model('TrainingBooking', trainingBookingSchema);
