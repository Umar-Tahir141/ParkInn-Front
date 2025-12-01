import '../index.css'
import { useStateContext } from "./ContextProvider";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import axiosClient from "./axiosClient";
import React, { useEffect, useRef, useState } from "react";
import off1 from "./assets/30-off.jpg";
import off2 from "./assets/50-0ff.jpg";
import off3 from "./assets/60-off.jpg";
import lhr from "./assets/Lahore-ParkingLot.jpg";
import isl from "./assets/Parking-Islamabad.jpeg";
import khi from "./assets/Karachi-Parking.jpeg";
import mlt from "./assets/Multan-Parking.jpeg";

export default function Bookings() {
  const { user } = useStateContext();
  const navigate = useNavigate();

  // Carousel Logic
  const carouselRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const items = [
    { img: off1, title: "One Day package", desc: "30% off every 24 hrs — extra hours charged at 50 Rs/hr.", oldPrice: "1200Rs", newPrice: "840Rs", discount: "30% Off" },
    { img: off2, title: "One Week package", desc: "50% off every 7 days — extra hours less than 24 charged at 50 Rs/hr.", oldPrice: "8400Rs", newPrice: "4200Rs", discount: "50% Off" },
    { img: off3, title: "One Month package", desc: "60% off every 30 days extra hours less than 24 charged at 50 Rs/hr.", oldPrice: "36000Rs", newPrice: "14400Rs", discount: "60% Off" },
  ];
  const total = items.length;
  const goPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((i) => Math.max(i - 1, 0));
    setTimeout(() => setIsAnimating(false), 600);
  };

  const goNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((i) => Math.min(i + 1, total - 1));
    setTimeout(() => setIsAnimating(false), 600);
  };

  // Responsive check
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = (e) => setIsMobile(!e.matches);
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);
    setIsMobile(!mq.matches);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);
  useEffect(() => { if (!isMobile) setIndex(0); }, [isMobile]);

  // Reservation type
const [reservationType, setReservationType] = useState("Hourly");

// City type
const [City, setCity] = useState("Lahore");

// Popup open
const [popupOpen, setPopupOpen] = useState(false);

// Start & End Date
const [startDate, setStartDate] = useState(() => {
  const d = new Date();
  d.setHours(d.getHours() + 2, 0, 0, 0);
  return d;
});

const [endDate, setEndDate] = useState(() => {
  const d = new Date();
  d.setHours(d.getHours() + 6, 0, 0, 0);
  return d;
});

const wrapperRef = useRef(null);

// Close popup on outside click
useEffect(() => {
  function handleClickOutside(event) {
    if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
      setPopupOpen(false);
    }
  }
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

useEffect(() => {
  if (reservationType === "Weekly") {
    const newEnd = new Date(startDate);
    newEnd.setDate(newEnd.getDate() + 7);
    setEndDate(newEnd);
  }

  if (reservationType === "Monthly") {
    const newEnd = new Date(startDate);
    newEnd.setDate(newEnd.getDate() + 30);
    setEndDate(newEnd);
  }
}, [reservationType, startDate]);

// Format for display in main field
const formatDate = (d) => {
  const options = { day: "2-digit", month: "short" };
  const hours = d.getHours();
  const displayHours = hours % 12 || 12;
  const ampm = hours >= 12 ? "PM" : "AM";
  return `${d.toLocaleDateString("en-US", options)} | ${displayHours} ${ampm}`;
};

// Handle changes
const handleStartDateChange = (e) => {
  const [year, month, day] = e.target.value.split("-");
  const newDate = new Date(year, month - 1, day, 0, 0, 0, 0); // Local 12 AM
  setStartDate(newDate);
};

const handleStartTimeChange = (e) => {
  const [hour, minute] = e.target.value.split(":");
  const base = new Date(startDate);
  const updated = new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate(),
    Number(hour),
    Number(minute),
    0,
    0
  );
  setStartDate(updated);
};

const handleEndDateChange = (e) => {
  const [year, month, day] = e.target.value.split("-");
  const newDate = new Date(year, month - 1, day, 0, 0, 0, 0); // Local 12 AM
  setEndDate(newDate);
};

const handleEndTimeChange = (e) => {
  const [hour, minute] = e.target.value.split(":");
  const base = new Date(endDate);
  const updated = new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate(),
    Number(hour),
    Number(minute),
    0,
    0
  );
  setEndDate(updated);
};

// 12-hour options
const hourOptions = Array.from({ length: 24 }, (_, i) => {
  const ampm = i >= 12 ? "PM" : "AM";
  const display = i % 12 || 12;
  return {
    value: `${i.toString().padStart(2, "0")}:00`,
    label: `${display}:00 ${ampm}`,
  };
});
const [calculatedPrice, setCalculatedPrice] = useState(null);
// Submit
const handleSubmit = (e) => {
  e.preventDefault();
  console.log("Reservation Type:", reservationType);
  console.log("Start:", startDate.toString());
  if (reservationType === "Hourly") console.log("End:", endDate.toString());

  let price = 0;  // ✅ Declare here so all conditions can use it

  if (reservationType === "Hourly" || reservationType === "Daily") {
    const diffMs = endDate - startDate; // Time difference in ms
    const totalHours = Math.ceil(diffMs / (1000 * 60 * 60)); // Convert to hours

    const fullDays = Math.floor(totalHours / 24);
    const remainingHours = totalHours % 24;

    // Each 24 hours = 840 Rs
    price += fullDays * 840;

    // Remaining hours charged at 50 Rs/hour
    if (remainingHours > 0) {
      price += remainingHours * 50;
    }
  }

  // ✅ Weekly (fixed price 4200 Rs)
  if (reservationType === "Weekly") {
    price = 4200;
  }

  // ✅ Monthly (fixed price 14400 Rs)
  if (reservationType === "Monthly") {
    price = 14400;
  }

  // ✅ Set the calculated price in state
  setCalculatedPrice(price);

  // ✅ Close popup
  setPopupOpen(false);
};

  const [period, setPeriod] = useState("daily"); // default
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [lisno, setLisno] = useState("");
  const { setHasUnreadNotifications, setLastNotificationId } = useStateContext();

  const formatDatee = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

  const handleBooking = async (e) => {
  try {
    e.preventDefault();
    const token = localStorage.getItem("ACCESS_TOKEN");
    

    const response = await axiosClient.post(
      "http://127.0.0.1:8000/api/bookings",
      {
        user_id: user?.id,              // From context
        email: user?.email,            // Optional if needed
        reservation_type: reservationType,
        city: City,
        start_time: formatDatee(startDate),
        end_time: formatDatee(endDate),
        amount: calculatedPrice,
        vehicle_type: vehicle,
        license_no: lisno,         // From input
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Booking Saved:", response.data);
    navigate("/dashboard/booking-history"); // ✅ Redirect after success
    setHasUnreadNotifications(true);
    setLastNotificationId(`booking-${new Date().getTime()}`);
  } catch (error) {
    const data = error.response?.data;

  if (error.response?.status === 409) {
    alert(data.message);  // 🚫 Show message for ongoing booking
    return;
  }
    console.error("❌ Booking Error:", error.response?.data || error);
  }
};

if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <>
    
    <div className="mt-20 w-[90%] sm:w-[96%]  font-roboto space-y-6 border-b border-[#333333] pb-10">
    <div className="sm:w-[70%] w-[100%] mx-auto sm:mx-0">
    <p className="inline text-lg bg-#1A1A1A border-2 border-[#262626] rounded-full px-4 py-2">Our Packages</p>
    <p className="text-sm text-white/60 mt-6 ml-4">We have the best deals that will help you to, Save More Money</p>
    </div>

    <div className="w-full">
      {/* Enhanced Carousel Container */}
      <div className="relative w-full">
        {/* Desktop Layout - Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-4 justify-center">
          {items.map((it, i) => (
            <div key={i} className="flex justify-center">
              <div className="w-full max-w-[300px] h-[440px] bg-gradient-to-br from-gray-900 via-[#0f0f0f] to-black 
                            border-2 border-gray-700 rounded-xl p-6 shadow-2xl backdrop-blur-sm 
                            relative overflow-hidden group hover:border-green-500/50 transition-all duration-300">
                {/* Animated Background Elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500 animate-pulse"></div>
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-green-500 rounded-full opacity-10 blur-xl group-hover:opacity-20 transition-opacity"></div>
                <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-blue-500 rounded-full opacity-10 blur-xl group-hover:opacity-20 transition-opacity"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                <div className="relative z-10 h-full flex flex-col">
                  <img
                    src={it.img}
                    alt={it.title}
                    className="w-full h-[160px]  mb-6 rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-4">{it.title}</h3>
                    <p className="text-sm text-gray-400 mb-6 leading-relaxed">{it.desc}</p>
                    <div className="space-y-3">
                      <p className="text-xs text-gray-500">Price</p>
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-3">
                          <span className="text-lg text-gray-400 line-through">
                            {it.oldPrice}
                          </span>
                          <span className="text-white text-xl font-bold">
                            {it.newPrice}
                          </span>
                        </div>
                        <span className="text-green-400 text-sm font-semibold bg-green-500/20 px-3 py-1 rounded-full">
                          {it.discount}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative h-[550px] flex items-center justify-center">
          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            disabled={isAnimating || index === 0}
            className="absolute -left-6 z-40 w-10 h-10 bg-gray-800 hover:bg-gray-700 
                     border border-gray-600 rounded-full flex items-center justify-center 
                     text-white transition-all duration-300 transform hover:scale-110 
                     disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ←
          </button>

          <button
            onClick={goNext}
            disabled={isAnimating || index === total - 1}
            className="absolute -right-6 z-40 w-10 h-10 bg-gray-800 hover:bg-gray-700 
                     border border-gray-600 rounded-full flex items-center justify-center 
                     text-white transition-all duration-300 transform hover:scale-110 
                     disabled:opacity-30 disabled:cursor-not-allowed"
          >
            →
          </button>

          {/* Carousel Container */}
          <div ref={carouselRef} className="relative w-full h-full flex items-center justify-center">
            {items.map((it, i) => {
              const getCardPosition = (cardIndex) => {
                const relativeIndex = (cardIndex - index + total) % total;
                if (relativeIndex === 0) return "center";
                if (relativeIndex === 1) return "right";
                if (relativeIndex === total - 1) return "left";
                return "hidden";
              };

              const position = getCardPosition(i);
             const cardClass = `
  absolute transition-all duration-600 ease-out transform-gpu
  ${position === "center"
    ? "scale-100 translate-x-0 z-30 opacity-100"
    : position === "left"
    ? "scale-90 -translate-x-[120%] opacity-0 z-0"
    : position === "right"
    ? "scale-90 translate-x-[120%] opacity-0 z-0"
    : "opacity-0 hidden"}
`;

              return (
                <div key={i} className={`w-full flex justify-center ${cardClass}`}>
                  <div className="w-full max-w-[320px] h-[490px]  bg-gradient-to-br from-gray-900 via-[#0f0f0f] to-black 
                                border-2 border-gray-700 rounded-xl p-6 shadow-2xl backdrop-blur-sm 
                                relative overflow-hidden group hover:border-green-500/50 transition-all duration-300">
                    {/* Animated Background Elements */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500 animate-pulse"></div>
                    <div className="absolute -top-12 -right-12 w-24 h-24 bg-green-500 rounded-full opacity-10 blur-xl group-hover:opacity-20 transition-opacity"></div>
                    <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-blue-500 rounded-full opacity-10 blur-xl group-hover:opacity-20 transition-opacity"></div>
                    
                    {/* Grid Pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                    <div className="relative z-10 h-full flex flex-col">
                      <img
                        src={it.img}
                        alt={it.title}
                        className="w-full h-[160px] object-cover mb-6 rounded-lg group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-4">{it.title}</h3>
                        <p className="text-sm text-gray-400 mb-6 leading-relaxed">{it.desc}</p>
                        <div className="space-y-3">
                          <p className="text-xs text-gray-500">Price</p>
                          <div className="flex items-baseline justify-between">
                            <div className="flex items-baseline gap-3">
                              <span className="text-lg text-gray-400 line-through">
                                {it.oldPrice}
                              </span>
                              <span className="text-white text-xl font-bold">
                                {it.newPrice}
                              </span>
                            </div>
                            <span className="text-green-400 text-sm font-semibold bg-green-500/20 px-3 py-1 rounded-full">
                              {it.discount}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Dots */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-40 flex gap-4">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true);
                    setIndex(i);
                    setTimeout(() => setIsAnimating(false), 600);
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === index 
                    ? 'bg-gradient-to-r from-green-400 to-blue-400 scale-125' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="absolute top-2 right-2 z-40 bg-black/50 backdrop-blur-sm 
                        border border-gray-700 rounded px-2 py-1">
            <span className="text-gray-400 text-sm">
              {index + 1} / {total}
            </span>
          </div>
        </div>
      </div>
    </div>

    </div>

    <div className="mt-6 text-5xl">Book my Spot</div>
    {/* Important Note */}
      <div className="mt-8 bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 
                    backdrop-blur-sm relative overflow-hidden max-w-4xl mx-auto">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-green-500 to-blue-500"></div>
        <div className="ml-3">
          <p className="font-bold text-green-400 mb-2 text-sm flex items-center gap-2">
            <span>⚠️</span> IMPORTANT NOTE
          </p>
          <p className="text-gray-300 text-xs leading-relaxed">
            Once a booking is created, you have to{" "}
            <span className="text-yellow-400 font-semibold">complete payment before the start time.</span>{" "}
            Unpaid bookings will be marked as{" "}
            <span className="text-red-400 font-semibold">Expired</span>.
            <br />
            Reservation time starts from your selected{" "}
            <span className="text-blue-400 font-semibold">Start Time if not checked in also.</span>. 
            Fees are <span className="text-red-400 font-semibold">non-refundable</span>.
          </p>
        </div>
      </div>

<div className="pb-0">
<form  className="mt-10" onSubmit={handleBooking}>
  <div className="flex flex-wrap gap-4">
  {/* Reservation Type */}
        <div className="relative w-60 sm:w-72">
          <div className="relative overflow-visible">
            <select
              type="text"
              required
              value={reservationType}
              onChange={(e) => setReservationType(e.target.value)}
              placeholder=" "
              className="rounded-lg peer text-sm sm:text-lg w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            >
              <option value="Hourly">Hourly/Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
            <label
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none 
              transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-500 
              peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs"
            >
              Reservation Type
            </label>
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

        {/* Location */}
        <div className="relative w-60 sm:w-72">
          <div className="relative overflow-visible">
            <select
              required
              type="text"
              value={City}
              onChange={(e) => setCity(e.target.value)}
              placeholder=" "
              className="rounded-lg text-sm sm:text-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            >
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Karachi">Karachi</option>
              <option value="Multan">Multan</option>
            </select>
            <label
              className="absolute  left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none 
              transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-500 
              peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs"
            >
              Choose Your Location
            </label>
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

        

        {/* Start & End Date-Time Field */}
<div className="relative w-80 sm:w-80 cursor-pointer" ref={wrapperRef}>
  <div
    className="rounded-lg w-full h-14 bg-[#1A1A25] text-white px-4 flex items-center justify-between border border-[#2A2A35] shadow-[inset_0_1px_0_0_#2A2A35] hover:shadow-[inset_0_1px_0_0_#22c55e] transition-all"
    onClick={() => setPopupOpen(!popupOpen)}
  >

        {/* Labels + Values */}
<div className="flex items-center justify-between w-full">
  {/* Start Section */}
  <div className="flex flex-col text-xs text-white/60">
    <span>Start Time</span>
    <span className="text-white text-xs sm:text-sm mt-1">{formatDate(startDate)}</span>
  </div>

  {/* End Section - only if Hourly */}
  {reservationType  && (
    <div className="flex flex-col text-xs text-white/60 mx-6">
      <span>End Time</span>
      <span className="text-white text-xs sm:text-sm mt-1">{formatDate(endDate)}</span>
    </div>
  )}

  {/* Arrow */}
  <span className="flex items-center ml-auto">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-6 h-6 text-white/50 mt-[4px]"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
        clipRule="evenodd"
      />
    </svg>
  </span>
</div>
  </div>

  {/* Popup */}
  {popupOpen && (
    <div className="absolute mt-2 w-full bg-[#1A1A25] border border-green-500 rounded-lg p-4 z-50 shadow-lg">
      {/* Start */}
      <div className="flex flex-col mb-4">
        <label className="text-white/60 mb-1">Start Time</label>
        <div className="flex gap-2">
          <input
            type="date"
            value={startDate.toLocaleDateString("en-CA")}
            onChange={handleStartDateChange}
            className="w-1/2 rounded-lg bg-[#141414] text-white px-2 py-1 [&::-webkit-calendar-picker-indicator]:invert"
          />
          <select
            value={`${startDate.getHours().toString().padStart(2, "0")}:00`}
            onChange={handleStartTimeChange}
            className="w-1/2 rounded-lg bg-[#141414] text-white px-2 py-1"
          >
            {hourOptions.map((h) => (
              <option key={h.value} value={h.value}>
                {h.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* End (only for Hourly) */}
      {reservationType === "Hourly" && (
        <div className="flex flex-col mb-4">
          <label className="text-white/60 mb-1">End Time</label>
          <div className="flex gap-2">
            <input
              type="date"
              value={endDate.toLocaleDateString("en-CA")}
              onChange={handleEndDateChange}
              min={startDate.toLocaleDateString("en-CA")}
              className="w-1/2 rounded-lg bg-[#141414] text-white px-2 py-1 [&::-webkit-calendar-picker-indicator]:invert"
            />
            <select
  value={`${endDate.getHours().toString().padStart(2, "0")}:00`}
  onChange={handleEndTimeChange}
  className="w-1/2 rounded-lg bg-[#141414] text-white px-2 py-1"
>
  {hourOptions
    .filter((h) => {
      // If same date, only show times after start time
      if (
        endDate.toDateString() === startDate.toDateString()
      ) {
        return parseInt(h.value.split(":")[0]) > startDate.getHours();
      }
      return true; // Otherwise show all
    })
    .map((h) => (
      <option key={h.value} value={h.value}>
        {h.label}
      </option>
    ))}
</select>
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <button type="button" onClick={handleSubmit} className="bg-green-500 text-white px-6 py-2 rounded">
          Submit
        </button>
      </div>
    </div>
  )}
</div>
        </div>
  
        <div className="flex flex-wrap gap-0 sm:gap-4">
        {/* Full Name */}
        <div className="relative w-60 mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              type="text"
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            <label
              className="absolute text-sm sm:text-lg left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none 
              transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-500 
              peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs"
            >
              Vehicle Type Eg. Honda Civic
            </label>
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>
     
      {/* Liscense Number */}
        <div className="relative w-60 -mt-6 sm:mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
              required
              value={lisno}
              onChange={(e) => setLisno(e.target.value)}
              type="text"
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            <label
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none 
              transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-500 
              peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs"
            >
              Liscense No.
            </label>
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>
        </div>
        
    {/* Locations */}
{City === "Lahore" && (
<div className="mt-4 sm:mt-10 sm:flex space-y-5 sm:space-y-0 gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
<div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
<div className="mt-2 hidden sm:block">
<img src={lhr} alt="Lahore Parking Lot" className=" object-cover w-[130px] h-[100px] rounded-lg shadow-lg" />
</div>
<div className="block mt-2">
<span>Block K Gulberg 2, Lahore, Pakistan</span>
<div className="flex mt-2 gap-2 items-center">
  <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
  <span>5.0</span>
</div>
<div className=" mt-6 sm:mt-2 flex justify-between">
<div className="flex">
<span className="text-sm sm:text-xl">Price: </span>
<span className="text-lg font-medium sm:text-xl">{calculatedPrice !== null ? `${calculatedPrice}Rs` : ""}</span>
</div>
<button  type="submit"  className="text-sm sm:text-lg bg-green-500 text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
</div>
</div>
</div>
<div className="sm:w-[50%] sm:h-[450px] rounded-lg">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.8816070890307!2d74.34501087140237!3d31.522531516902227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904f9c56f37f3%3A0xead29cd2ebeb14a8!2sParking%20Lot!5e0!3m2!1sen!2s!4v1760611573294!5m2!1sen!2s"
    width="100%"
    className="rounded-lg"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
</div>)}

{City === "Islamabad" && (
<div className="mt-4 sm:mt-10 space-y-5 sm:space-y-0 sm:flex gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
<div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
<div className="hidden sm:block mt-2">
<img src={isl} alt="Islamabad Parking Lot" className="  w-[130px] h-[100px] rounded-lg shadow-lg" />
</div>
<div className="block mt-2">
<span>I-16 Markaz (East), Islamabad, Pakistan</span>
<div className="flex mt-2 gap-2 items-center">
  <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
  <span>4.2</span>
</div>
<div className="sm:mt-2 mt-6 flex justify-between">
<div className="flex">
<span className="sm:text-xl text-sm">Price: </span>
<span className="sm:text-xl text-lg">{calculatedPrice !== null ? `${calculatedPrice}Rs` : ""}</span>
</div>
<button  type="submit" className="bg-green-500 sm:text-lg text-sm text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
</div>
</div>
</div>
<div className="sm:w-[50%] sm:h-[450px] rounded-lg">
  <iframe
     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.315537404658!2d72.93673972401425!3d33.59711654162809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df97220fa035f9%3A0xd043e9f202126f0e!2sParking%20lot%2C%20I-16%20Markaz%20(East)%20I-16%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1760613550170!5m2!1sen!2s" 
    width="100%"
    className="rounded-lg"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
</div>)}

{City === "Multan" && (
<div className="mt-10 sm:flex gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
<div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
<div className="hidden sm:block mt-2">
<img src={mlt} alt="Multan Parking Lot" className="  w-[130px] h-[100px] rounded-lg shadow-lg" />
</div>
<div className="block mt-2">
<span>Abdali Rd, Adali Colony, Multan, Pakistan</span>
<div className="flex mt-2 gap-2 items-center">
  <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
  <span>4.2</span>
</div>
<div className="sm:mt-2 mt-6 flex justify-between">
<div className="flex">
<span className="sm:text-xl text-sm">Price: </span>
<span className="sm:text-xl text-lg">{calculatedPrice !== null ? `${calculatedPrice}Rs` : ""}</span>
</div>
<button  type="submit" className="bg-green-500 sm:text-lg text-sm text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
</div>
</div>
</div>
<div className="sm:w-[50%] sm:h-[450px] rounded-lg">
  <iframe
     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.5859919029676!2d71.44098447383034!3d30.191818311576167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b33d8416b297d%3A0x1fa4de0ac38b3ae0!2sParking%20lot%2C%20Abdali%20Rd%2C%20Adali%20Colony%2C%20Multan%2C%20Pakistan!5e0!3m2!1sen!2s!4v1760614327901!5m2!1sen!2s" 
    width="100%"
    className="rounded-lg"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
</div>)}

{City === "Karachi" && (
<div className="mt-10 sm:flex gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
<div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
<div className="hidden sm:block mt-2">
<img src={khi} alt="Karachi Parking Lot" className="  w-[130px] h-[100px] rounded-lg shadow-lg" />
</div>
<div className="block mt-2">
<span>Block 4 Clifton Road, Karachi, Pakistan</span>
<div className="flex mt-2 gap-2 items-center">
  <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
  <span>4.2</span>
</div>
<div className="sm:mt-2 mt-6 flex justify-between">
<div className="flex">
<span className="sm:text-xl text-sm">Price: </span>
<span className="sm:text-xl text-lg">{calculatedPrice !== null ? `${calculatedPrice}Rs` : ""}</span>
</div>
<button  type="submit" className="bg-green-500 sm:text-lg text-sm text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
</div>
</div>
</div>
<div className="sm:w-[50%] sm:h-[450px] rounded-lg">
  <iframe
     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.81564204207!2d67.02634337357931!3d24.801765597607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33d097935fe03%3A0x48bc1ff38ec6ffb2!2sParking%20lot%2C%20Block%204%20Clifton%2C%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1760613963583!5m2!1sen!2s"
    width="100%"
    className="rounded-lg"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
</div>)}
        

</form>
</div>


    </>
    
  )
}