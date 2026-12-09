const express = require('express');
const {
  getDashboardAnalytics,
  getUsers,
  updateUserStatus,
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, authorizeRoles('admin'));

router.get('/analytics', getDashboardAnalytics);
router.get('/users', getUsers);
router.put('/users/:id', updateUserStatus);

module.exports = router;
