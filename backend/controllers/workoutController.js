const WorkoutProgram = require('../models/WorkoutProgram');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { slugify } = require('../utils/generateCode');

exports.getWorkouts = asyncHandler(async (req, res) => {
  const { category, difficulty, search } = req.query;
  const query = { isActive: true };

  if (category && category !== 'ALL') query.category = category;
  if (difficulty && difficulty !== 'ALL') query.difficulty = difficulty;
  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [{ name: regex }, { description: regex }, { category: regex }];
  }

  const workouts = await WorkoutProgram.find(query).sort({ createdAt: 1 });
  res.json({ success: true, count: workouts.length, workouts });
});

exports.getWorkoutById = asyncHandler(async (req, res) => {
  const workout = await WorkoutProgram.findById(req.params.id);
  if (!workout) {
    return res.status(404).json({ success: false, message: 'Workout exercise not found.' });
  }
  res.json({ success: true, workout });
});

exports.createWorkout = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = `${slugify(payload.name)}-${Date.now().toString().slice(-3)}`;
  const workout = await WorkoutProgram.create(payload);
  res.status(201).json({ success: true, workout });
});

exports.updateWorkout = asyncHandler(async (req, res) => {
  const workout = await WorkoutProgram.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!workout) {
    return res.status(404).json({ success: false, message: 'Workout not found.' });
  }
  res.json({ success: true, workout });
});

exports.deleteWorkout = asyncHandler(async (req, res) => {
  const workout = await WorkoutProgram.findByIdAndDelete(req.params.id);
  if (!workout) {
    return res.status(404).json({ success: false, message: 'Workout not found.' });
  }
  res.json({ success: true, message: 'Workout removed.' });
});
