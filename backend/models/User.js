const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const addressSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim: true },
    phone: { type: String, trim: true },
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    postalCode: { type: String, trim: true },
    country: { type: String, default: 'India' },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true }
);

const progressEntrySchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    weightKg: { type: Number, min: 20, max: 350 },
    bodyFatPercent: { type: Number, min: 2, max: 70 },
    workoutsCompleted: { type: Number, default: 0, min: 0 },
    caloriesBurned: { type: Number, default: 0, min: 0 },
    notes: { type: String, trim: true },
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    role: {
      type: String,
      enum: ['member', 'trainer', 'admin'],
      default: 'member',
    },
    avatar: {
      type: String,
      default: '',
    },
    fitnessGoal: {
      type: String,
      enum: ['Weight Loss', 'Muscle Building', 'Strength', 'Endurance', 'General Fitness'],
      default: 'General Fitness',
    },
    addresses: [addressSchema],
    wishlistProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    wishlistSupplements: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Supplement' }],
    savedWorkouts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'WorkoutProgram' }],
    fitnessProgress: [progressEntrySchema],
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'Users',
  }
);

userSchema.index({ role: 1 });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
