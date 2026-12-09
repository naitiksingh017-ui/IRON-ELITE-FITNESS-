const mongoose = require('mongoose');

const supplementSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Supplement name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    categoryGroup: {
      type: String,
      enum: [
        'PROTEIN SUPPLEMENTS',
        'MUSCLE BUILDING AND PERFORMANCE',
        'POST-WORKOUT RECOVERY',
        'GENERAL NUTRITION',
      ],
      required: true,
    },
    proteinType: {
      type: String,
      enum: [
        'Whey Concentrate',
        'Whey Isolate',
        'Hydrolyzed Whey',
        'Plant-Based',
        'Casein',
        'Creatine',
        'Pre-Workout',
        'Amino Acids',
        'Electrolytes',
        'Carbohydrates',
        'Recovery / Bar',
        'Vitamins & Omega-3',
      ],
      required: true,
    },
    categoryRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    flavour: {
      type: String,
      required: true,
      trim: true,
    },
    availableFlavours: [{ type: String, trim: true }],
    weight: {
      type: String,
      required: true,
      trim: true,
    },
    availableWeights: [{ type: String, trim: true }],
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discountPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 90,
    },
    finalPrice: {
      type: Number,
      min: 0,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    images: [{ type: String, required: true }],
    ingredients: {
      type: String,
      required: true,
      trim: true,
    },
    nutritionFacts: {
      servingSize: { type: String, required: true },
      servingsPerContainer: { type: String, required: true },
      caloriesPerServing: { type: String, required: true },
      proteinPerServing: { type: String, required: true },
      carbsPerServing: { type: String, default: '0 g' },
      fatPerServing: { type: String, default: '0 g' },
      sugarPerServing: { type: String, default: '0 g' },
      sodiumPerServing: { type: String, default: '0 mg' },
      additionalNotes: { type: String, default: '' },
    },
    allergenInfo: {
      type: String,
      required: true,
      trim: true,
    },
    directionsForUse: {
      type: String,
      required: true,
      trim: true,
    },
    advisoryNotice: {
      type: String,
      default:
        'Food/dietary supplement. Not intended to diagnose, treat, cure, or prevent any disease. Consult a qualified physician or registered dietitian before use, especially if pregnant, nursing, or managing a medical condition.',
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    batchNumber: {
      type: String,
      required: true,
      trim: true,
    },
    authenticityInfo: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      default: 4.6,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
      min: 0,
    },
    soldCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isDemoProduct: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'Supplements',
  }
);

supplementSchema.index({ name: 'text', brand: 'text', category: 'text', flavour: 'text' });
supplementSchema.index({ categoryGroup: 1, proteinType: 1, brand: 1, finalPrice: 1 });
supplementSchema.index({ expiryDate: 1 });

supplementSchema.pre('save', function (next) {
  const discount = this.discountPercent || 0;
  this.finalPrice = Math.round(this.price * (1 - discount / 100));
  next();
});

module.exports = mongoose.model('Supplement', supplementSchema);
