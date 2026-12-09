const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { getJwtSecret } = require('../middleware/authMiddleware');

const signToken = (userId) =>
  jwt.sign({ id: userId }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  avatar: user.avatar,
  fitnessGoal: user.fitnessGoal,
  addresses: user.addresses,
  wishlistProducts: user.wishlistProducts,
  wishlistSupplements: user.wishlistSupplements,
  savedWorkouts: user.savedWorkouts,
  fitnessProgress: user.fitnessProgress,
  createdAt: user.createdAt,
});

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, fitnessGoal } = req.body;

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
  }

  const user = await User.create({
    name,
    email,
    password,
    phone: phone || '',
    fitnessGoal: fitnessGoal || 'General Fitness',
    role: 'member',
  });

  const token = signToken(user._id);
  res.status(201).json({
    success: true,
    token,
    user: sanitizeUser(user),
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  if (!user.isActive) {
    return res.status(403).json({ success: false, message: 'Your account has been deactivated.' });
  }

  const token = signToken(user._id);
  res.json({
    success: true,
    token,
    user: sanitizeUser(user),
  });
});

exports.logout = asyncHandler(async (_req, res) => {
  res.json({ success: true, message: 'Logged out successfully.' });
});

exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('wishlistProducts')
    .populate('wishlistSupplements')
    .populate('savedWorkouts');

  res.json({ success: true, user });
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, fitnessGoal, addresses, avatar } = req.body;
  const user = await User.findById(req.user._id);

  if (name) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (fitnessGoal) user.fitnessGoal = fitnessGoal;
  if (avatar !== undefined) user.avatar = avatar;
  if (Array.isArray(addresses)) user.addresses = addresses;

  await user.save();
  res.json({ success: true, user: sanitizeUser(user) });
});

exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+resetPasswordToken +resetPasswordExpires'
  );

  if (!user) {
    return res.json({
      success: true,
      message: 'If an account matches that email, password reset instructions have been generated.',
    });
  }

  const resetToken = crypto.randomBytes(20).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  // Return token in dev/demo mode so it can be verified without an external SMTP server
  res.json({
    success: true,
    message: 'Password reset token generated (valid for 15 minutes).',
    demoResetToken: process.env.NODE_ENV === 'production' ? undefined : resetToken,
  });
});

exports.resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  if (!token || !password || password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Valid reset token and new password (min 6 chars) are required.',
    });
  }

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  }).select('+password +resetPasswordToken +resetPasswordExpires');

  if (!user) {
    return res.status(400).json({ success: false, message: 'Reset token is invalid or expired.' });
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ success: true, message: 'Password updated successfully. You can now sign in.' });
});

exports.addProgressEntry = asyncHandler(async (req, res) => {
  const { weightKg, bodyFatPercent, workoutsCompleted, caloriesBurned, notes, date } = req.body;
  const user = await User.findById(req.user._id);

  user.fitnessProgress.push({
    date: date ? new Date(date) : new Date(),
    weightKg: weightKg ? Number(weightKg) : undefined,
    bodyFatPercent: bodyFatPercent ? Number(bodyFatPercent) : undefined,
    workoutsCompleted: workoutsCompleted ? Number(workoutsCompleted) : 0,
    caloriesBurned: caloriesBurned ? Number(caloriesBurned) : 0,
    notes: notes || '',
  });

  await user.save();
  res.status(201).json({ success: true, fitnessProgress: user.fitnessProgress });
});

exports.toggleWishlist = asyncHandler(async (req, res) => {
  const { itemType, itemId } = req.body;
  const user = await User.findById(req.user._id);

  if (itemType === 'Supplement') {
    const idx = user.wishlistSupplements.findIndex((id) => String(id) === String(itemId));
    if (idx > -1) user.wishlistSupplements.splice(idx, 1);
    else user.wishlistSupplements.push(itemId);
  } else {
    const idx = user.wishlistProducts.findIndex((id) => String(id) === String(itemId));
    if (idx > -1) user.wishlistProducts.splice(idx, 1);
    else user.wishlistProducts.push(itemId);
  }

  await user.save();
  const updated = await User.findById(req.user._id)
    .populate('wishlistProducts')
    .populate('wishlistSupplements');

  res.json({
    success: true,
    wishlistProducts: updated.wishlistProducts,
    wishlistSupplements: updated.wishlistSupplements,
  });
});

exports.toggleSavedWorkout = asyncHandler(async (req, res) => {
  const { workoutId } = req.body;
  const user = await User.findById(req.user._id);

  const idx = user.savedWorkouts.findIndex((id) => String(id) === String(workoutId));
  if (idx > -1) user.savedWorkouts.splice(idx, 1);
  else user.savedWorkouts.push(workoutId);

  await user.save();
  const updated = await User.findById(req.user._id).populate('savedWorkouts');
  res.json({ success: true, savedWorkouts: updated.savedWorkouts });
});
