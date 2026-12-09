const Trainer = require('../models/Trainer');
const TrainingProgram = require('../models/TrainingProgram');
const TrainingBooking = require('../models/TrainingBooking');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { slugify } = require('../utils/generateCode');
const { createPaymentOrder, verifyAndCompletePayment } = require('../services/paymentService');

// --- TRAINERS ---
exports.getTrainers = asyncHandler(async (req, res) => {
  const { specialization } = req.query;
  const query = { isActive: true };
  if (specialization && specialization !== 'ALL') {
    query.specialization = specialization;
  }
  const trainers = await Trainer.find(query).sort({ rating: -1 });
  res.json({ success: true, trainers });
});

exports.createTrainer = asyncHandler(async (req, res) => {
  const trainer = await Trainer.create(req.body);
  res.status(201).json({ success: true, trainer });
});

exports.updateTrainer = asyncHandler(async (req, res) => {
  const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!trainer) {
    return res.status(404).json({ success: false, message: 'Trainer not found.' });
  }
  res.json({ success: true, trainer });
});

exports.deleteTrainer = asyncHandler(async (req, res) => {
  const trainer = await Trainer.findByIdAndDelete(req.params.id);
  if (!trainer) {
    return res.status(404).json({ success: false, message: 'Trainer not found.' });
  }
  res.json({ success: true, message: 'Trainer removed.' });
});

// --- TRAINING PROGRAMS ---
exports.getPrograms = asyncHandler(async (req, res) => {
  const { difficulty } = req.query;
  const query = { isActive: true };
  if (difficulty && difficulty !== 'ALL') {
    query.difficulty = difficulty;
  }
  const programs = await TrainingProgram.find(query).populate('trainer').sort({ createdAt: 1 });
  res.json({ success: true, programs });
});

exports.createProgram = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = `${slugify(payload.name)}-${Date.now().toString().slice(-3)}`;
  const program = await TrainingProgram.create(payload);
  res.status(201).json({ success: true, program });
});

exports.updateProgram = asyncHandler(async (req, res) => {
  const program = await TrainingProgram.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!program) {
    return res.status(404).json({ success: false, message: 'Training program not found.' });
  }
  res.json({ success: true, program });
});

exports.deleteProgram = asyncHandler(async (req, res) => {
  const program = await TrainingProgram.findByIdAndDelete(req.params.id);
  if (!program) {
    return res.status(404).json({ success: false, message: 'Training program not found.' });
  }
  res.json({ success: true, message: 'Training program deleted.' });
});

// --- TRAINING BOOKINGS ---
exports.createBookingCheckout = asyncHandler(async (req, res) => {
  const { trainerId, programId, packageName, sessionDate, timeSlot } = req.body;

  const trainer = await Trainer.findById(trainerId);
  if (!trainer || !trainer.isActive) {
    return res.status(404).json({ success: false, message: 'Trainer not found.' });
  }

  let amount = trainer.hourlyRate;
  let resolvedPackage = packageName || 'Single Personal Training Session';

  if (programId) {
    const program = await TrainingProgram.findById(programId);
    if (program) {
      amount = program.price;
      resolvedPackage = program.name;
    }
  } else if (packageName) {
    const pkg = trainer.trainingPackages.find((p) => p.name === packageName);
    if (pkg) {
      amount = pkg.price;
    }
  }

  // Check slot conflict on the same date
  const dayStart = new Date(sessionDate);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(dayStart);
  dayEnd.setHours(23, 59, 59, 999);

  const conflict = await TrainingBooking.findOne({
    trainer: trainerId,
    sessionDate: { $gte: dayStart, $lte: dayEnd },
    timeSlot,
    status: { $in: ['confirmed', 'rescheduled'] },
  });

  if (conflict) {
    return res.status(409).json({
      success: false,
      message: `The ${timeSlot} slot is already booked on this date. Please choose another slot.`,
    });
  }

  const paymentOrder = await createPaymentOrder({
    userId: req.user._id,
    amountInINR: amount,
    purpose: 'training',
    metadata: { trainerId, programId: programId || null, resolvedPackage, sessionDate, timeSlot },
  });

  res.json({
    success: true,
    amount,
    packageName: resolvedPackage,
    paymentOrder,
  });
});

exports.verifyBookingPayment = asyncHandler(async (req, res) => {
  const {
    trainerId,
    programId,
    packageName,
    sessionDate,
    timeSlot,
    goals,
    price,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    simulateDemoSuccess,
  } = req.body;

  const payment = await verifyAndCompletePayment({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    simulateDemoSuccess: Boolean(simulateDemoSuccess),
  });

  const booking = await TrainingBooking.create({
    user: req.user._id,
    trainer: trainerId,
    program: programId || null,
    packageName: packageName || 'Single Personal Training Session',
    sessionDate: new Date(sessionDate),
    timeSlot,
    goals: goals || '',
    price: Number(price || payment.amount),
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentId: payment._id,
  });

  payment.referenceId = booking._id;
  await payment.save();

  const populated = await TrainingBooking.findById(booking._id)
    .populate('trainer', 'name photo specialization')
    .populate('program', 'name duration difficulty');

  res.status(201).json({
    success: true,
    message: 'Training session confirmed!',
    booking: populated,
  });
});

exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await TrainingBooking.find({ user: req.user._id })
    .populate('trainer', 'name photo specialization experienceYears')
    .populate('program', 'name duration difficulty')
    .sort({ sessionDate: 1 });
  res.json({ success: true, bookings });
});

exports.getAllBookings = asyncHandler(async (_req, res) => {
  const bookings = await TrainingBooking.find()
    .populate('user', 'name email phone')
    .populate('trainer', 'name specialization')
    .populate('program', 'name')
    .sort({ createdAt: -1 });
  res.json({ success: true, bookings });
});

exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await TrainingBooking.findById(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  if (String(booking.user) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking.' });
  }

  booking.status = 'cancelled';
  await booking.save();
  res.json({ success: true, message: 'Training booking cancelled.', booking });
});

exports.rescheduleBooking = asyncHandler(async (req, res) => {
  const { sessionDate, timeSlot, reason } = req.body;
  const booking = await TrainingBooking.findById(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  if (String(booking.user) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized to reschedule this booking.' });
  }

  booking.rescheduleHistory.push({
    previousDate: booking.sessionDate,
    previousSlot: booking.timeSlot,
    reason: reason || 'Customer requested reschedule',
  });

  booking.sessionDate = new Date(sessionDate);
  booking.timeSlot = timeSlot;
  booking.status = 'rescheduled';
  await booking.save();

  const populated = await TrainingBooking.findById(booking._id)
    .populate('trainer', 'name photo specialization')
    .populate('program', 'name duration difficulty');

  res.json({ success: true, message: 'Training session rescheduled.', booking: populated });
});
