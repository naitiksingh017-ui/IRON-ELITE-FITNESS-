import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMe = useCallback(async () => {
    const token = localStorage.getItem('ief_token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      return data.user;
    } catch {
      localStorage.removeItem('ief_token');
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('ief_token', data.token);
    await fetchMe();
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    localStorage.setItem('ief_token', data.token);
    await fetchMe();
    return data.user;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore network error on logout
    }
    localStorage.removeItem('ief_token');
    setUser(null);
  };

  const toggleWishlist = async (itemType, itemId) => {
    const { data } = await api.post('/auth/wishlist', { itemType, itemId });
    setUser((prev) =>
      prev
        ? {
            ...prev,
            wishlistProducts: data.wishlistProducts,
            wishlistSupplements: data.wishlistSupplements,
          }
        : prev
    );
    return data;
  };

  const toggleSavedWorkout = async (workoutId) => {
    const { data } = await api.post('/auth/saved-workouts', { workoutId });
    setUser((prev) => (prev ? { ...prev, savedWorkouts: data.savedWorkouts } : prev));
    return data;
  };

  const isInWishlist = (itemType, itemId) => {
    if (!user) return false;
    const list = itemType === 'Supplement' ? user.wishlistSupplements : user.wishlistProducts;
    return (list || []).some((entry) => String(entry?._id || entry) === String(itemId));
  };

  const isWorkoutSaved = (workoutId) => {
    if (!user) return false;
    return (user.savedWorkouts || []).some((entry) => String(entry?._id || entry) === String(workoutId));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        refreshUser: fetchMe,
        toggleWishlist,
        toggleSavedWorkout,
        isInWishlist,
        isWorkoutSaved,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
