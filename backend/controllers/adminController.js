const User = require('../models/User');
const Product = require('../models/Product');
const Supplement = require('../models/Supplement');
const Membership = require('../models/Membership');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const TrainingBooking = require('../models/TrainingBooking');
const ContactMessage = require('../models/ContactMessage');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { syncExpiredMemberships } = require('../services/membershipService');

exports.getDashboardAnalytics = asyncHandler(async (_req, res) => {
  await syncExpiredMemberships();

  const [
    totalCustomers,
    activeMemberships,
    expiredMemberships,
    totalOrders,
    totalTrainingBookings,
    totalProducts,
    totalSupplements,
    openQueries,
    verifiedPayments,
    bestProducts,
    bestSupplements,
    popularPlansAgg,
    monthlyPaymentsAgg,
    recentOrders,
  ] = await Promise.all([
    User.countDocuments({ role: 'member' }),
    Membership.countDocuments({ status: 'active' }),
    Membership.countDocuments({ status: 'expired' }),
    Order.countDocuments({ paymentStatus: 'paid' }),
    TrainingBooking.countDocuments({ status: { $ne: 'cancelled' } }),
    Product.countDocuments(),
    Supplement.countDocuments(),
    ContactMessage.countDocuments({ status: { $ne: 'resolved' }, type: { $ne: 'newsletter' } }),
    Payment.aggregate([
      { $match: { status: 'verified' } },
      { $group: { _id: '$purpose', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]),
    Product.find().sort({ soldCount: -1 }).limit(5).select('name category finalPrice soldCount stock'),
    Supplement.find().sort({ soldCount: -1 }).limit(5).select('name brand finalPrice soldCount stock'),
    Membership.aggregate([
      { $group: { _id: '$planName', subscribers: { $sum: 1 }, revenue: { $sum: '$amountPaid' } } },
      { $sort: { subscribers: -1 } },
    ]),
    Payment.aggregate([
      { $match: { status: 'verified' } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          revenue: { $sum: '$amount' },
          transactions: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]),
    Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(6),
  ]);

  const revenueByPurpose = { order: 0, membership: 0, training: 0 };
  let totalRevenue = 0;
  for (const row of verifiedPayments) {
    revenueByPurpose[row._id] = row.total;
    totalRevenue += row.total;
  }

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyRevenueSeries = monthlyPaymentsAgg.map((m) => ({
    month: `${monthNames[(m._id.month - 1) % 12]} ${m._id.year}`,
    revenue: m.revenue,
    transactions: m.transactions,
  }));

  // Current month revenue
  const now = new Date();
  const currentMonthEntry = monthlyPaymentsAgg.find(
    (m) => m._id.year === now.getFullYear() && m._id.month === now.getMonth() + 1
  );
  const monthlyRevenue = currentMonthEntry ? currentMonthEntry.revenue : totalRevenue;

  const bestSellingItems = [
    ...bestProducts.map((p) => ({
      name: p.name.slice(0, 28),
      type: 'Equipment',
      sold: p.soldCount,
      revenue: p.soldCount * p.finalPrice,
    })),
    ...bestSupplements.map((s) => ({
      name: s.name.slice(0, 28),
      type: 'Supplement',
      sold: s.soldCount,
      revenue: s.soldCount * s.finalPrice,
    })),
  ]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 6);

  res.json({
    success: true,
    analytics: {
      kpis: {
        totalRevenue,
        monthlyRevenue,
        totalSales: totalOrders,
        activeMembers: activeMemberships,
        expiredMemberships,
        totalRegisteredCustomers: totalCustomers,
        trainingBookings: totalTrainingBookings,
        catalogCount: totalProducts + totalSupplements,
        openQueries,
      },
      revenueByPurpose: [
        { name: 'Equipment & Supplements', value: revenueByPurpose.order },
        { name: 'Memberships', value: revenueByPurpose.membership },
        { name: 'Personal Training', value: revenueByPurpose.training },
      ],
      monthlyRevenueSeries,
      bestSellingItems,
      popularPlans: popularPlansAgg.map((p) => ({
        planName: p._id,
        subscribers: p.subscribers,
        revenue: p.revenue,
      })),
      recentOrders,
    },
  });
});

exports.getUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json({ success: true, users });
});

exports.updateUserStatus = asyncHandler(async (req, res) => {
  const { role, isActive } = req.body;
  const user = await User.findById(req.params.id).select('-password');
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }
  if (role) user.role = role;
  if (isActive !== undefined) user.isActive = isActive;
  await user.save();
  res.json({ success: true, user });
});
