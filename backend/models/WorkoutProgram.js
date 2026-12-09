const mongoose = require('mongoose');

const workoutProgramSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Exercise name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'Chest',
        'Back',
        'Shoulders',
        'Biceps',
        'Triceps',
        'Legs',
        'Abs',
        'Full Body',
        'Cardio',
        'Strength Training',
      ],
      required: true,
    },
    mediaUrl: {
      type: String,
      required: true,
    },
    mediaType: {
      type: String,
      enum: ['image', 'video'],
      default: 'image',
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    sets: {
      type: String,
      required: true,
    },
    reps: {
      type: String,
      required: true,
    },
    restPeriod: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      required: true,
    },
    equipmentNeeded: {
      type: String,
      default: 'Bodyweight / Gym Standard',
    },
    instructions: [{ type: String, required: true }],
    targetMuscles: [{ type: String }],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'WorkoutPrograms',
  }
);

workoutProgramSchema.index({ category: 1, difficulty: 1 });
workoutProgramSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('WorkoutProgram', workoutProgramSchema);
