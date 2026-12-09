const express = require('express');
const {
  getPlans,
  createPlan,
  updatePlan,
  deletePlan,
  createMembershipCheckout,
  verifyMembershipPayment,
  getMyMemberships,
  getAllMemberships,
} = require('../controllers/membershipController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/plans', getPlans);
router.post('/plans', protect, authorizeRoles('admin'), createPlan);
router.put('/plans/:id', protect, authorizeRoles('admin'), updatePlan);
router.delete('/plans/:id', protect, authorizeRoles('admin'), deletePlan);

router.post('/checkout', protect, createMembershipCheckout);
router.post('/verify', protect, verifyMembershipPayment);
router.get('/my', protect, getMyMemberships);
router.get('/all', protect, authorizeRoles('admin'), getAllMemberships);

module.exports = router;
