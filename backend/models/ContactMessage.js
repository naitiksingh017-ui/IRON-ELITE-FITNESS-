const mongoose = require('mongoose');

const contactMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['enquiry', 'newsletter', 'support'],
      default: 'enquiry',
    },
    status: {
      type: String,
      enum: ['new', 'in-review', 'resolved'],
      default: 'new',
    },
    adminNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    collection: 'ContactMessages',
  }
);

contactMessageSchema.index({ status: 1, type: 1, createdAt: -1 });

module.exports = mongoose.model('ContactMessage', contactMessageSchema);
