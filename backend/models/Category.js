const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    group: {
      type: String,
      enum: [
        'STRENGTH EQUIPMENT',
        'CARDIO EQUIPMENT',
        'GYM ACCESSORIES',
        'PROTEIN SUPPLEMENTS',
        'MUSCLE BUILDING AND PERFORMANCE',
        'POST-WORKOUT RECOVERY',
        'GENERAL NUTRITION',
        'WORKOUT',
      ],
      required: true,
    },
    storeType: {
      type: String,
      enum: ['equipment', 'supplement', 'workout'],
      required: true,
    },
    description: { type: String, trim: true, default: '' },
    image: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'Categories',
  }
);

categorySchema.index({ storeType: 1, group: 1 });

module.exports = mongoose.model('Category', categorySchema);
