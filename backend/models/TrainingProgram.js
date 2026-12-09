const mongoose = require('mongoose');

const weeklyScheduleSchema = new mongoose.Schema(
  {
    day: { type: String, required: true },
    focus: { type: String, required: true },
    durationMinutes: { type: Number, default: 60 },
  },
  { _id: false }
);

const trainingProgramSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Program name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
      required: true,
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
      required: true,
    },
    weeklySchedule: [weeklyScheduleSchema],
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      default: '',
    },
    highlights: [{ type: String }],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'TrainingPrograms',
  }
);

trainingProgramSchema.index({ difficulty: 1, trainer: 1 });

module.exports = mongoose.model('TrainingProgram', trainingProgramSchema);
