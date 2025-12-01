import React from "react";
import { useStateContext } from "./ContextProvider";
import { Navigate, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, ClipboardCheck, Clock, CheckCircle2, DollarSign, CalendarPlus, CheckCircle } from "lucide-react";

export default function Adminpanel() {
  const { user, hasUnreadNotifications } = useStateContext();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const adminNav = [
    { path: "/admin/revenue-report", label: "Revenue Report", icon: DollarSign },
    { path: "/admin/users", label: "User Management", icon: Users },
    { path: "/admin/bookings-requests", label: "Booking Requests", icon: ClipboardCheck },
    { path: "/admin/active-bookings", label: "Active Bookings", icon: Clock },
    { path: "/admin/finished-bookings", label: "Finished Bookings", icon: CheckCircle2 },
    { path: "/admin/manual-booking", label: "Manual Booking", icon: CalendarPlus },
    { path: "/admin/checkedin-bookings", label: "Checked-In Bookings", icon: CheckCircle },
  ];

  return (
    <>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 60 }}
        className="fixed top-[76px] h-[83%] w-64 px-4 py-6 bg-[#111111] border border-[#272727] rounded-xl shadow-[0_0_20px_#0c0c0c] font-roboto backdrop-blur-lg"
      >
        
        {/* Profile Section */}
        <div className="flex flex-col items-center text-white">
          <div className="w-16 h-16 rounded-full border-2 border-green-500 flex items-center justify-center">
            <Users className="text-green-500" size={36} />
          </div>
          <p className="mt-3 text-lg font-semibold">{user.name}</p>
          <p className="text-xs text-gray-400">{user.email}</p>
        </div>

        {/* Navigation */}
        <div className="mt-6 border-t border-white/10 pt-4 space-y-2">
          {adminNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-2 px-2 py-[6px] text-[13px] transition-all rounded-md ${
                  isActive
                    ? "bg-green-600 text-white font-semibold shadow-[0_0_10px_#22c55e]"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
        </div>

       

      </motion.div>
    </>
  );
}
