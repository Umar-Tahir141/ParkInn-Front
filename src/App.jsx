import React from 'react';
import './App.css';
import './index.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Trackbillform from './components/Trackbillform';
import About from './components/About';
import Contact from './components/Contact';
import Loginform from './components/loginform';
import Dashlay from './components/DashboardLay';
import Payhis from './components/Paymentmethod';
import Bookhis from './components/Bookinghistory';
import Payments from './components/Payments';
import Bookings from './components/Bookings';
import Notifications from './components/Notification';
import AdminLay from './components/AdminLay';
import Usermanagement from './components/Usermanagement';
import Bookingreq from './components/Bookingreq';
import Activebook from './components/ActiveBookings';
import Finishbook from './components/FinishedBookings';
import Revreport from './components/RevenueReport';
import Manualbook from './components/ManualBooking';
import Checkedinn from './components/CheckedInn';
import Otpverify from './components/Otpverification';
import GoogleSuccess from './components/GoogleSuccess';
import { ContextProvider, useStateContext } from "./components/ContextProvider";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

function AppRoutes() {
  const { token, user, canAccessPayment, loading } = useStateContext();

  if (loading) {
    return <div className="flex justify-center items-center h-screen text-white text-2xl">Loading...</div>;
  }

  return (
    <>
      <Navbar homeClass="sm:text-sm rounded-md px-3 py-2 md:text-base font-semibold text-gray-300 bg-[#141414] border border-[#666666] hover:text-white" />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Home />} />
        <Route path="/about" element={token ? <Navigate to="/dashboard" /> : <About />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/trackbill" element={<Trackbillform />} />
        <Route path="/otpverification" element={<Otpverify />} />
        <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Loginform />} />

        {/* Google OAuth success */}
        <Route path="/google-success" element={<GoogleSuccess />} />

        {/* User Dashboard */}
        <Route path="/dashboard/*" element={!token ? <Navigate to="/login" /> : user?.is_admin ? <Navigate to="/admin" /> : <Dashlay />}>
          <Route index element={<Bookings />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="booking-history" element={<Bookhis />} />
          <Route path="payments" element={<Payments />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="payment-method" element={canAccessPayment ? <Payhis /> : <Navigate to="/dashboard/payments" replace />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/admin/*" element={token && user?.is_admin ? <AdminLay /> : <Navigate to="/dashboard" />}>
          <Route path="users" element={<Usermanagement />} />
          <Route path="bookings-requests" element={<Bookingreq />} />
          <Route path="active-bookings" element={<Activebook />} />
          <Route path="finished-bookings" element={<Finishbook />} />
          <Route path="revenue-report" element={<Revreport />} />
          <Route path="manual-booking" element={<Manualbook />} />
          <Route path="checkedin-bookings" element={<Checkedinn />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ContextProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ContextProvider>
  );
}
