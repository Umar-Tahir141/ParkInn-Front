import React from "react";
import { useStateContext } from "./ContextProvider";
import { Navigate, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  CalendarCheck,
  Clock,
  CreditCard,
  Bell,
} from "lucide-react";

export default function Dashboard() {
  const { user, hasUnreadNotifications } = useStateContext();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const navItems = [
    { path: "/dashboard/bookings", label: "Book a Spot", icon: CalendarCheck },
    { path: "/dashboard/booking-history", label: "Booking Details", icon: Clock },
    { path: "/dashboard/payments", label: "Payments", icon: CreditCard },
  ];

  return (
    <>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 60 }}
        className="fixed top-[76px] h-[83%] w-64 px-6 py-8 bg-[#111111] border border-[#272727] rounded-xl shadow-[0_0_20px_#0c0c0c] font-roboto backdrop-blur-lg"
      >
        
        {/* Profile Section */}
        <div className="flex flex-col items-center text-white">
          <div className="w-20 h-20 rounded-full border-2 border-green-500 flex items-center justify-center">
            <User className="text-green-500" size={45} strokeWidth={2} />
          </div>
          <p className="mt-4 text-xl font-semibold">{user.name}</p>
          <p className="text-sm text-gray-400">{user.email}</p>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 border-t border-white/10 pt-6 space-y-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 text-sm transition-all rounded-md ${
                  isActive
                    ? "bg-green-600 text-white font-semibold shadow-[0_0_10px_#22c55e]"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Notifications */}
        <div className="mt-6 flex items-center gap-3 cursor-pointer hover:text-white transition">
          <div className="relative">
            <Bell className="text-green-500" size={20} />
            {hasUnreadNotifications && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-[10px] font-bold text-white rounded-full w-4 h-4 flex items-center justify-center">
                !
              </span>
            )}
          </div>

          <NavLink
            to="/dashboard/notifications"
            className="text-white/60 hover:text-white text-sm"
          >
            Notifications
          </NavLink>
        </div>

      </motion.div>
    </>
  );
}
