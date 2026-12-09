import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import EquipmentStorePage from './pages/EquipmentStorePage';
import EquipmentDetailPage from './pages/EquipmentDetailPage';
import SupplementStorePage from './pages/SupplementStorePage';
import SupplementDetailPage from './pages/SupplementDetailPage';
import MembershipsPage from './pages/MembershipsPage';
import PersonalTrainingPage from './pages/PersonalTrainingPage';
import WorkoutLibraryPage from './pages/WorkoutLibraryPage';
import NutritionGuidancePage from './pages/NutritionGuidancePage';
import CartCheckoutPage from './pages/CartCheckoutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import UserDashboardPage from './pages/UserDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <ScrollToTop />
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/equipment" element={<EquipmentStorePage />} />
                <Route path="/equipment/:id" element={<EquipmentDetailPage />} />
                <Route path="/supplements" element={<SupplementStorePage />} />
                <Route path="/supplements/:id" element={<SupplementDetailPage />} />
                <Route path="/memberships" element={<MembershipsPage />} />
                <Route path="/training" element={<PersonalTrainingPage />} />
                <Route path="/workouts" element={<WorkoutLibraryPage />} />
                <Route path="/nutrition" element={<NutritionGuidancePage />} />
                <Route path="/cart" element={<CartCheckoutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <UserDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminDashboardPage />
                    </ProtectedRoute>
                  }
                />
              </Route>
            </Routes>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
