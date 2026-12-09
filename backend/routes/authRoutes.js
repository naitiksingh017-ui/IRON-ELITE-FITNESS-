const express = require('express');
const {
  register,
  login,
  logout,
  getMe,
  updateProfile,
  forgotPassword,
  resetPassword,
  addProgressEntry,
  toggleWishlist,
  toggleSavedWorkout,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { requireFields } = require('../middleware/validateMiddleware');

const router = express.Router();

router.post('/register', requireFields(['name', 'email', 'password']), register);
router.post('/login', requireFields(['email', 'password']), login);
router.post('/logout', logout);
router.post('/forgot-password', requireFields(['email']), forgotPassword);
router.post('/reset-password', requireFields(['token', 'password']), resetPassword);

router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.post('/progress', protect, addProgressEntry);
router.post('/wishlist', protect, toggleWishlist);
router.post('/saved-workouts', protect, toggleSavedWorkout);

module.exports = router;
