const express = require('express');
const {
  getSupplements,
  getSupplementMeta,
  getSupplementById,
  createSupplement,
  updateSupplement,
  deleteSupplement,
} = require('../controllers/supplementController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/meta', getSupplementMeta);
router.get('/', getSupplements);
router.get('/:id', getSupplementById);
router.post('/', protect, authorizeRoles('admin'), createSupplement);
router.put('/:id', protect, authorizeRoles('admin'), updateSupplement);
router.delete('/:id', protect, authorizeRoles('admin'), deleteSupplement);

module.exports = router;
