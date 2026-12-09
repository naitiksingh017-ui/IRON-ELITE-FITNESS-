import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const EMPTY_CART = {
  items: [],
  subtotal: 0,
  couponCode: null,
  discountAmount: 0,
  deliveryCharge: 0,
  totalAmount: 0,
  freeShippingThreshold: 2999,
};

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(EMPTY_CART);
  const [cartLoading, setCartLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return;
    }
    try {
      setCartLoading(true);
      const { data } = await api.get('/shop/cart');
      setCart(data.cart || EMPTY_CART);
    } catch {
      setCart(EMPTY_CART);
    } finally {
      setCartLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async ({ itemType, productId, quantity = 1, variantLabel = '' }) => {
    const { data } = await api.post('/shop/cart/add', {
      itemType,
      productId,
      quantity,
      variantLabel,
    });
    setCart(data.cart);
    return data;
  };

  const updateQuantity = async (itemId, quantity) => {
    const { data } = await api.put(`/shop/cart/item/${itemId}`, { quantity });
    setCart(data.cart);
    return data;
  };

  const removeItem = async (itemId) => {
    const { data } = await api.delete(`/shop/cart/item/${itemId}`);
    setCart(data.cart);
    return data;
  };

  const applyCoupon = async (code) => {
    const { data } = await api.post('/shop/cart/coupon', { code });
    setCart(data.cart);
    return data;
  };

  const removeCoupon = async () => {
    const { data } = await api.delete('/shop/cart/coupon');
    setCart(data.cart);
    return data;
  };

  const clearCart = async () => {
    const { data } = await api.delete('/shop/cart/clear');
    setCart(data.cart);
    return data;
  };

  const itemCount = (cart.items || []).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        cartLoading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeItem,
        applyCoupon,
        removeCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
