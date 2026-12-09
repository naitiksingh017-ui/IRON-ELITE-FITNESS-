const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema(
  {
    itemType: {
      type: String,
      enum: ['Product', 'Supplement'],
      required: true,
    },
    productRef: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'items.itemType',
      required: true,
    },
    name: { type: String, required: true },
    brand: { type: String, default: '' },
    image: { type: String, default: '' },
    variantLabel: { type: String, default: '' },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1, max: 50 },
  },
  { _id: true }
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [cartItemSchema],
    couponCode: {
      type: String,
      default: null,
    },
    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    collection: 'Cart',
  }
);

module.exports = mongoose.model('Cart', cartSchema);
