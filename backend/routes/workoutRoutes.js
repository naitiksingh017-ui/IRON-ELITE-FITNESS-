const express = require('express');
const {
  getWorkouts,
  getWorkoutById,
  createWorkout,
  updateWorkout,
  deleteWorkout,
} = require('../controllers/workoutController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getWorkouts);
router.get('/:id', getWorkoutById);
router.post('/', protect, authorizeRoles('admin'), createWorkout);
router.put('/:id', protect, authorizeRoles('admin'), updateWorkout);
router.delete('/:id', protect, authorizeRoles('admin'), deleteWorkout);

module.exports = router;
