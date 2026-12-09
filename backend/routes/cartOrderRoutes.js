const express = require('express');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  applyCoupon,
  removeCoupon,
  createOrderCheckout,
  verifyOrderPayment,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  getMyPayments,
} = require('../controllers/cartOrderController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/cart', protect, getCart);
router.post('/cart/add', protect, addToCart);
router.put('/cart/item/:itemId', protect, updateCartItem);
router.delete('/cart/item/:itemId', protect, removeCartItem);
router.delete('/cart/clear', protect, clearCart);
router.post('/cart/coupon', protect, applyCoupon);
router.delete('/cart/coupon', protect, removeCoupon);

router.post('/orders/checkout', protect, createOrderCheckout);
router.post('/orders/verify', protect, verifyOrderPayment);
router.get('/orders/my', protect, getMyOrders);
router.get('/orders/all', protect, authorizeRoles('admin'), getAllOrders);
router.get('/orders/:id', protect, getOrderById);
router.put('/orders/:id/status', protect, authorizeRoles('admin'), updateOrderStatus);

router.get('/payments/my', protect, getMyPayments);

module.exports = router;
