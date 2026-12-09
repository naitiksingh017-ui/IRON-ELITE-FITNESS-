const express = require('express');
const {
  getReviews,
  createReview,
  submitContact,
  getContactMessages,
  updateContactStatus,
  getCoupons,
  createCoupon,
} = require('../controllers/reviewContactController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/reviews', getReviews);
router.post('/reviews', protect, createReview);

router.post('/contact', submitContact);
router.get('/contact', protect, authorizeRoles('admin'), getContactMessages);
router.put('/contact/:id', protect, authorizeRoles('admin'), updateContactStatus);

router.get('/coupons', getCoupons);
router.post('/coupons', protect, authorizeRoles('admin'), createCoupon);

module.exports = router;
