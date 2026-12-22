import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SpeedInsights } from '@vercel/speed-insights/react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import GlobalLoader from './components/GlobalLoader';
import PageLoader from './components/PageLoader';
import ErrorBoundary from './components/ErrorBoundary';

import { useAuth } from './context/AuthContext';
import { useTheme } from './context/ThemeContext';
import { useAnalytics } from './hooks/useAnalytics';

import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import LandlordRoute from './components/LandlordRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ListingDetailPage from './pages/ListingDetailPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';
import ListingFormPage from './pages/ListingFormPage';
import ChatPage from './pages/ChatPage';
import SettingsPage from './pages/SettingsPage';
import PublicProfilePage from './pages/PublicProfilePage';
import PaymentHistoryPage from './pages/PaymentHistoryPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import MapPage from './pages/MapPage';
import VerificationPage from './pages/VerificationPage';
import LandlordDashboardPage from './pages/LandlordDashboardPage';
import RewardsPage from './pages/RewardsPage';
import SubscriptionPage from './pages/SubscriptionPage';
import LandlordSubscriptionPage from './pages/LandlordSubscriptionPage';
import TenantSubscriptionPage from './pages/TenantSubscriptionPage';
import ForumHomePage from './pages/ForumHomePage';
import PostListPage from './pages/PostListPage';
import PostDetailPage from './pages/PostDetailPage';
import CompleteProfilePage from './pages/CompleteProfilePage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import BulkUploadPage from './pages/BulkUploadPage';
import PremiumSupportPage from './pages/PremiumSupportPage';
import TenantPreferencesPage from './pages/TenantPreferencesPage';
import BudgetCalculatorPage from './pages/BudgetCalculatorPage';
import MobileAppPage from './pages/MobileAppPage';

const AppContent = () => {
  const { isAuthLoading } = useAuth();
  const { theme } = useTheme();
  const [isSplashVisible, setIsSplashVisible] = useState(false);

  // Initialize Vercel Analytics
  useAnalytics();

  useEffect(() => {
    // Splash disabled
  }, []);

  const showSplashOrAuthLoader = isAuthLoading || isSplashVisible;

  if (showSplashOrAuthLoader) {
    if (isSplashVisible) {
      return <SplashScreen isLoading={true} />;
    }
    if (isAuthLoading) {
      return <GlobalLoader />;
    }
  }

  return (
    <>
      <div className="flex flex-col h-screen w-screen bg-bg-color transition-colors duration-300 overflow-hidden">
        <Navbar />
        <PageLoader />
        <main className="container mx-auto px-4 py-4 flex-grow overflow-auto md:px-6 lg:px-8">
          <ErrorBoundary>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/listing/:id" element={<ListingDetailPage />} />
              <Route path="/user/:id" element={<PublicProfilePage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/verify-email/:token" element={<EmailVerificationPage />} />
              <Route path="/verify-email" element={<EmailVerificationPage />} />
              <Route path="/budget-calculator" element={<BudgetCalculatorPage />} />
              <Route path="/subscription" element={<SubscriptionPage />} />
              <Route path="/subscription/landlord" element={<LandlordSubscriptionPage />} />
              <Route path="/subscription/tenant" element={<TenantSubscriptionPage />} />
              <Route path="/forgotpassword" element={<ForgotPasswordPage />} />
              <Route path="/resetpassword/:token" element={<ResetPasswordPage />} />
              <Route path="/mobile-app" element={<MobileAppPage />} />

              {/* Protected Routes */}
              <Route element={<PrivateRoute />}>
                <Route path="/forum" element={<ForumHomePage />} />
                <Route path="/forum/category/:categoryId" element={<PostListPage />} />
                <Route path="/forum/post/:postId" element={<PostDetailPage />} />
                <Route path="/complete-profile" element={<CompleteProfilePage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/profile/edit" element={<EditProfilePage />} />
                <Route path="/add-listing" element={<ListingFormPage />} />
                <Route path="/listing/edit/:id" element={<ListingFormPage />} />
                <Route path="/bulk-listing" element={<BulkUploadPage />} />
                <Route path="/messages" element={<ChatPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/payments" element={<PaymentHistoryPage />} />
                <Route path="/verification" element={<VerificationPage />} />
                <Route path="/rewards" element={<RewardsPage />} />
                <Route path="/support" element={<PremiumSupportPage />} />
                <Route path="/preferences" element={<TenantPreferencesPage />} />
              </Route>

              {/* Landlord Routes */}
              <Route path="/landlord" element={<LandlordRoute />}>
                <Route path="bulk-upload" element={<BulkUploadPage />} />
                <Route path="dashboard" element={<LandlordDashboardPage />} />
              </Route>

              {/* Admin Routes */}
              <Route element={<AdminRoute />}>
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <SpeedInsights />
    </>
  );
};

function App() {
  return <AppContent />;
}

export default App;
