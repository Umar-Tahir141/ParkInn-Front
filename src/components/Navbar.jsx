import React, {  useState, useRef, useEffect } from 'react';
import '../index.css';
import logo from './logo.png'
import {NavLink} from "react-router-dom";
import { useStateContext } from "./ContextProvider";
import {
  Users,
  CalendarCheck,
  Clock,
  CreditCard,
  Bell,
  ClipboardCheck,
  CheckCircle2, 
  DollarSign, 
  CalendarPlus, 
  CheckCircle
} from "lucide-react";

export default function Navbar(props) {
  const { user, token, setUser, setToken } = useStateContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("ACCESS_TOKEN");
    setMenuOpen(false);
  };

  

  const navItems = [
      { path: "/dashboard/bookings", label: "Book a Spot", icon: CalendarCheck },
      { path: "/dashboard/booking-history", label: "Booking Details", icon: Clock },
      { path: "/dashboard/payments", label: "Payments", icon: CreditCard },
    ];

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
      {/* ✅ GLASS BLUR NAVBAR ADDED HERE */}
      <div className="top-0 left-0 right-0 leading-none h-16 
                      bg-black/40 backdrop-blur-md 
                      border-b border-[#262626]
                      fixed z-40
                      
                      flex items-center transition-all duration-300">

        <div className="flex shrink-0 items-center">
          <img src={logo} alt="Logo" className="h-[130px] sm:h-[170px]" />
        </div>

        {/* Desktop Links */}
        <div className="sm:flex items-center sm:space-x-4 space-x-4 ml-5 hidden md:ml-auto md:pr-4 font-[Poppins]">

          {!token && (
            <>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                    : "relative px-4 py-2 font-semibold text-gray-300 text-sm md:text-base transition-all duration-300 group"
                }
              >
                <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Home</span>
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
                <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                    : "relative px-4 py-2 font-semibold text-gray-300 text-sm md:text-base transition-all duration-300 group"
                }
              >
                <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">About</span>
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
                <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
              </NavLink>
            </>
          )}

          {token && !user?.is_admin && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                  : "relative px-4 py-2 font-semibold text-gray-300 text-sm md:text-base transition-all duration-300 group"
              }
            >
              <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Dashboard</span>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
              <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
            </NavLink>
          )}

          {token && user?.is_admin && (
            <NavLink
              to="/admin/revenue-report"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                  : "relative px-4 py-2 font-semibold text-gray-300 text-sm md:text-base transition-all duration-300 group"
              }
            >
              <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Admin Panel</span>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
              <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
            </NavLink>
          )}

          <NavLink
            to="/trackbill"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                : "relative px-4 py-2 font-semibold text-gray-300 text-sm md:text-base transition-all duration-300 group"
            }
          >
            <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Track Bill</span>
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
            <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
          </NavLink>

          <NavLink
            to="/contactus"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                : "relative px-4 py-2 font-semibold text-gray-300 text-sm md:text-base transition-all duration-300 group"
            }
          >
            <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Contact Us</span>
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
            <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
          </NavLink>

          {token && (
            <span className="sm:text-sm px-3 py-2 md:text-base font-semibold text-green-400 tracking-wide">
              Welcome! {user?.name}
            </span>
          )}

          {!token ? (
            <NavLink
              to="/login"
              className="relative group flex items-center gap-2 px-2 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg overflow-hidden transition-transform duration-300  hover:shadow-green-500/40"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-green-400 to-green-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></span>
              <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-black/20 backdrop-blur-md">
                <i className="fa-solid fa-unlock group-hover:rotate-12 transition-transform duration-300"></i>
              </span>
              <span className="relative z-10">Login</span>
              <span className="absolute -inset-1 rounded-full border border-green-500 opacity-0 group-hover:opacity-40 animate-ping"></span>
            </NavLink>
          ) : (
            <button
              onClick={handleLogout}
              className="relative group flex items-center gap-2 px-2 py-1 rounded-full bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-red-500/40"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-rose-400 to-red-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></span>
              <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-black/20 backdrop-blur-md">
                <i className="fa-solid fa-lock group-hover:-rotate-12 transition-transform duration-300"></i>
              </span>
              <span className="relative z-10">Logout</span>
              <span className="absolute -inset-1 rounded-full border border-red-500 opacity-0 group-hover:opacity-40 animate-ping"></span>
            </button>
          )}
        </div>

        <div className="ml-auto sm:hidden block mr-2"  onClick={() => setMenuOpen(!menuOpen)}>
          <i className="fas fa-bars text-white text-2xl"></i>
        </div>
      </div>
      
      {menuOpen && (
        <div className="fixed scrollbar-hide overflow-y-auto min-h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] top-16 w-[80%] bg-black/90 z-50 p-6 right-0 rounded-lg">
          <div className="flex flex-col space-y-3">
            {!token && (
            <>
              <NavLink
                onClick={() => setMenuOpen(false)}
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-400 text-lg relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                    : "relative px-4 py-2 font-semibold text-gray-300 text-lg md:text-base transition-all duration-300 group"
                }
              >
                <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Home</span>
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
                <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-lg text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                    : "relative  px-4 py-2 font-semibold text-gray-300 text-lg md:text-base transition-all duration-300 group"
                }
              >
                <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">About</span>
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
                <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
              </NavLink>
            </>
          )}


          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/trackbill"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-lg text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                : "relative px-4 py-2 font-semibold text-gray-300 text-lg md:text-base transition-all duration-300 group"
            }
          >
            <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Track Bill</span>
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
            <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
          </NavLink>

          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/contactus"
            className={({ isActive }) =>
              isActive
                ? "font-semibold text-green-400 text-lg relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                : "relative px-4 py-2 font-semibold text-gray-300 text-lg md:text-base transition-all duration-300 group"
            }
          >
            <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Contact Us</span>
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
            <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
          </NavLink>

          {token && !user?.is_admin && (
            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-lg text-green-400 relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                  : "relative px-4 py-2 font-semibold text-gray-300 text-lg md:text-base transition-all duration-300 group"
              }
            >
              <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Dashboard</span>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
              <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
            </NavLink>
          )}

          {token && user?.is_admin && (
            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/admin/revenue-report"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-green-400 text-lg relative px-4 py-2 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-400"
                  : "relative px-4 py-2 font-semibold text-gray-300 text-lg md:text-base transition-all duration-300 group"
              }
            >
              <span className="relative z-10 group-hover:text-green-400 group-hover:translate-y-[-2px] group-hover:scale-105 transition-all duration-300 tracking-wide">Admin Panel</span>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-400 group-hover:w-full transition-all duration-300"></span>
              <span className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-40 group-hover:blur-md bg-green-600 transition-all duration-500"></span>
            </NavLink>
          )}


          </div>

          {token && user?.is_admin && (
            <div className="mt-2 px-2 py-2 flex flex-col">
              <div className="space-y-2">
                        {adminNav.map((item) => (
                          <NavLink
                            onClick={() => setMenuOpen(false)}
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
              </div>
          )}

          {token && !user?.is_admin && (
            <div className="mt-6 mb-4 px-2 py-2 flex flex-col">

              {/* Navigation Links */}
                      <div className=" space-y-3">
                        {navItems.map((item) => (
                          <NavLink
                            onClick={() => setMenuOpen(false)}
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

            </div>
          )}

          
          {!token ? (
            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/login"
              className="relative top-8 group flex items-center gap-2 px-2 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg overflow-hidden transition-transform duration-300  hover:shadow-green-500/40"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-green-400 to-green-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></span>
              <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-black/20 backdrop-blur-md">
                <i className="fa-solid fa-unlock group-hover:rotate-12 transition-transform duration-300"></i>
              </span>
              <span className="relative z-10">Login</span>
              <span className="absolute -inset-1 rounded-full border border-green-500 opacity-0 group-hover:opacity-40 animate-ping"></span>
            </NavLink>
          ) : (
            <button
              onClick={handleLogout}
              className="relative group top-2 flex items-center gap-2 px-2 py-1 rounded-full bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-red-500/40"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-rose-400 to-red-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></span>
              <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-black/20 backdrop-blur-md">
                <i className="fa-solid fa-lock group-hover:-rotate-12 transition-transform duration-300"></i>
              </span>
              <span className="relative z-10">Logout</span>
              <span className="absolute -inset-1 rounded-full border border-red-500 opacity-0 group-hover:opacity-40 animate-ping"></span>
            </button>
          )}

          
            
              
        </div>

      )}
      
    </>
  );
}
