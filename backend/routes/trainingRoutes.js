const express = require('express');
const {
  getTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
  getPrograms,
  createProgram,
  updateProgram,
  deleteProgram,
  createBookingCheckout,
  verifyBookingPayment,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  rescheduleBooking,
} = require('../controllers/trainingController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/trainers', getTrainers);
router.post('/trainers', protect, authorizeRoles('admin'), createTrainer);
router.put('/trainers/:id', protect, authorizeRoles('admin'), updateTrainer);
router.delete('/trainers/:id', protect, authorizeRoles('admin'), deleteTrainer);

router.get('/programs', getPrograms);
router.post('/programs', protect, authorizeRoles('admin'), createProgram);
router.put('/programs/:id', protect, authorizeRoles('admin'), updateProgram);
router.delete('/programs/:id', protect, authorizeRoles('admin'), deleteProgram);

router.post('/bookings/checkout', protect, createBookingCheckout);
router.post('/bookings/verify', protect, verifyBookingPayment);
router.get('/bookings/my', protect, getMyBookings);
router.get('/bookings/all', protect, authorizeRoles('admin'), getAllBookings);
router.put('/bookings/:id/cancel', protect, cancelBooking);
router.put('/bookings/:id/reschedule', protect, rescheduleBooking);

module.exports = router;
