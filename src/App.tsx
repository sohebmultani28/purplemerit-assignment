
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import WebsitePage from './pages/WebsitePage';
import DashboardPage from './pages/DashboardPage';
import AvailabilityPage from './pages/AvailabilityPage';
import SchedulingPage from './pages/SchedulingPage';
import WalletPage from './pages/WalletPage';
import DMAutomationPage from './pages/DMAutomationPage';

import './App.css';

function ProtectedRoute() {
  const isLoggedIn = localStorage.getItem('purplemerit-logged-in') === 'true';

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Creator onboarding */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/website" element={<WebsitePage />} />

        {/* Protected pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/availability" element={<AvailabilityPage />} />
          <Route path="/scheduling" element={<SchedulingPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/dm-automation" element={<DMAutomationPage />} />
        </Route>

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
