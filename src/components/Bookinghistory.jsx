import React, { useEffect, useState, useRef } from "react";
import axiosClient from "./axiosClient";
import "../index.css";
import { useStateContext } from "./ContextProvider";
import { Navigate, useNavigate } from "react-router-dom";

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);
  const { setCanAccessPayment, setHasUnreadNotifications, setLastNotificationId, user } = useStateContext();
  const navigate = useNavigate();
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("None");
  




  useEffect(() => {
  const today = new Date();
  const sevenDaysAfter = new Date();
  sevenDaysAfter.setDate(today.getDate() + 7);
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(today.getDate() - 5);

  // Format to YYYY-MM-DD
  const format = (d) => d.toISOString().split("T")[0];

  setFromDate(format(fiveDaysAgo));
  setToDate(format(sevenDaysAfter));
}, []);


  const [, forceUpdate] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate((x) => x + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("ACCESS_TOKEN");
        const [bookingsRes, paymentsRes] = await Promise.all([
          axiosClient.get("/bookings", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axiosClient.get("/payments", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setBookings(bookingsRes.data);
        setPayments(paymentsRes.data);
        console.log("TOKEN:", token);

      } catch (error) {
        console.error("Error fetching:", error);
      }
    };

    fetchData();

     // 🔁 Then auto-fetch every 60 seconds
  const interval = setInterval(fetchData, 60000); // every 1 minute

  return () => clearInterval(interval); // cleanup when unmounted
  }, []);

  if (!user) return <Navigate to="/login" />;

 let filteredBookings = [...bookings].filter((b) => b.status !== "Booking Expired");

// If status filter is active → ignore date filters completely
if (statusFilter !== "None") {
  filteredBookings = filteredBookings.filter((b) =>
    b.status === statusFilter
  );
} else {
  // Apply date filters only when status is NONE
  filteredBookings = filteredBookings.filter((b) => {
    const bookingDate = new Date(b.start_time);

    if (fromDate && bookingDate < new Date(fromDate)) return false;
    if (toDate && bookingDate > new Date(toDate + "T23:59:59")) return false;

    return true;
  });
}

const sortedBookings = filteredBookings.sort((a, b) => b.id - a.id);



const expiredIds = useRef(new Set()); // Track bookings that have already triggered
const initialExpired = useRef(new Set()); // Track bookings already expired when page loaded

// 1️⃣ On first data load, mark already-expired bookings so they won't trigger
useEffect(() => {
  if (!bookings.length) return;

  const now = Date.now();
  bookings.forEach((b) => {
    const start = new Date(b.start_time).getTime();
    const end = new Date(b.end_time).getTime();
    const created = new Date(b.created_at).getTime();
    const grace24h = 24 * 60 * 60 * 1000;
    const gap = start - created;

    let alreadyExpired = false;

    if (b.payment_status || b.status.includes("Payment Done") || b.status === "Booking Started") {
      alreadyExpired = now >= end;
    } else if (gap >= grace24h) {
      const deadline = created + grace24h;
      alreadyExpired = now >= deadline || now >= start;
    } else {
      alreadyExpired = now >= start;
    }

    if (alreadyExpired) {
      initialExpired.current.add(b.id); // store expired-at-load bookings
      expiredIds.current.add(b.id);     // mark them as already handled
    }
  });
}, [bookings]);

// 2️⃣ Then, continuously watch for *newly* expired bookings in real time
useEffect(() => {
  if (!bookings.length) return;

  const interval = setInterval(() => {
    const now = Date.now();

    bookings.forEach((b) => {
      if (expiredIds.current.has(b.id)) return; // already notified, skip

      const start = new Date(b.start_time).getTime();
      const end = new Date(b.end_time).getTime();
      const created = new Date(b.created_at).getTime();
      const grace24h = 24 * 60 * 60 * 1000;
      const gap = start - created;

      let shouldBeExpired = false;

      if (b.payment_status || b.status.includes("Payment Done") || b.status === "Booking Started") {
        shouldBeExpired = now >= end;
      } else if (gap >= grace24h) {
        const deadline = created + grace24h;
        shouldBeExpired = now >= deadline || now >= start;
      } else {
        shouldBeExpired = now >= start;
      }

      // ✅ Only trigger if it becomes expired *after page load*
      if (shouldBeExpired && !initialExpired.current.has(b.id)) {
        expiredIds.current.add(b.id);

        setHasUnreadNotifications(true);
        setLastNotificationId(`booking-${b.id}-${Date.now()}`);

        console.log(`🔔 Booking ${b.id} expired just now — notification sent`);
      }
    });
  }, 1000);

  return () => clearInterval(interval);
}, [bookings]);

  const nextCard = () => {
    if (isAnimating || sortedBookings.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % sortedBookings.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevCard = () => {
    if (isAnimating || sortedBookings.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + sortedBookings.length) % sortedBookings.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

 /* const handlePayNow = (booking) => {
    setCanAccessPayment(true);
    navigate("/dashboard/payment-method", {
      state: {
        amount: booking.amount,
        bookingId: booking.id,
        bookingNumber: booking.booking_number,
      },
    });
  }; */

  const handleStripePayment = async (booking) => {
  try {
    const token = localStorage.getItem("ACCESS_TOKEN");

    const response = await axiosClient.post(
      "/api/create-checkout-session",
      {
        booking_id: booking.id,
        booking_number: booking.booking_number,
        amount: booking.amount,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Redirect to Stripe Checkout
    window.location.href = response.data.url;
  } catch (error) {
    console.error("Stripe payment error:", error);
    alert("Payment failed. Check console for details.");
  }
};


  const formatCountdown = (ms) => {
    if (ms <= 0) return "Expired";
    let sec = Math.floor(ms / 1000);
    const days = Math.floor(sec / 86400);
    sec %= 86400;
    const hrs = Math.floor(sec / 3600);
    sec %= 3600;
    const mins = Math.floor(sec / 60);
    return `${days} D ${hrs} H ${mins} M`;
  };

  const getCountdown = (b) => {
  const now = Date.now();
  const start = new Date(b.start_time).getTime();
  const end = new Date(b.end_time).getTime();
  const created = new Date(b.created_at).getTime();
  const grace24h = 24 * 60 * 60 * 1000;
  const gap = start - created;

  // ✅ 1️⃣ Priority: Payment completed bookings
  if (b.payment_status || b.status.includes("Payment Done") || b.status === "Booking Started") {
    if (now >= end) return "Booking Completed";

    if (now < start && b.status.includes("Payment Done")) {
      return "Proceed to Check-in";
    }

    return formatCountdown(end - now);
  }

  // ✅ 2️⃣ Pending Payment Logic
  if (gap >= grace24h) {
    const deadline = created + grace24h;
    if (now >= deadline || now >= start) return "Expired";
    return formatCountdown(deadline - now);
  } else {
    if (now >= start) return "Expired";
    return formatCountdown(start - now);
  }
};



  const isGracePayable = (b) => {
    if (b.status !== "Pending Payment") return false;

  const now = new Date().getTime();
  const start = new Date(b.start_time).getTime();

  const paymentDeadline = start + 24 * 60 * 60 * 1000; // 24 hours after start

  return now < paymentDeadline;
  } // ✅ still allowed until deadline

  const statusColor = (status) => {
    if (status.includes("Completed")) return "text-green-500";
    if (status.includes("Expired")) return "text-red-400";
    if (status.includes("Pending")) return "text-yellow-400";
    if (status.includes("Waiting")) return "text-blue-400";
    if (status.includes("Started")) return "text-green-400";
    return "text-gray-300";
  };

  const getCardPosition = (index) => {
    const total = sortedBookings.length;
    const relativeIndex = (index - currentIndex + total) % total;
    
    if (relativeIndex === 0) return "center";
    if (relativeIndex === 1 || (currentIndex === 0 && index === total - 1)) return "right";
    if (relativeIndex === total - 1 || (currentIndex === total - 1 && index === 0)) return "left";
    return "hidden";
  };

  const BookingCard = ({ booking, position }) => {
    const cardClass = `
      absolute transition-all duration-600 ease-out transform-gpu
      ${position === "center" 
        ? "scale-100 rotate-0 translate-x-0 z-30 opacity-100" 
        : position === "left" 
        ? "scale-90 -rotate-y-12 -translate-x-64 z-20 opacity-70" 
        : position === "right" 
        ? "scale-90 rotate-y-12 translate-x-64 z-20 opacity-70" 
        : "scale-50 opacity-0"
      }
    `;

    return (
      <div className={cardClass}>
        <div className="sm:w-80 sm:h-[480px] bg-gradient-to-br from-gray-900 via-[#0f0f0f] to-black 
                      border-2 border-gray-700 rounded-xl p-4 shadow-2xl 
                      backdrop-blur-sm relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500 animate-pulse"></div>
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-green-500 rounded-full opacity-10 blur-xl"></div>
          <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-blue-500 rounded-full opacity-10 blur-xl"></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

          <div className="relative z-10 h-full flex flex-col">
            {/* Header */}
            <div className="text-center mb-4">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  #{booking.booking_number}
                </h2>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
              </div>
              <div className={`text-sm font-semibold ${statusColor(booking.status)}`}>
                {booking.status}
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="bg-black/50 border border-gray-700 rounded-lg p-3 mb-3 text-center">
              <div className="text-xs text-gray-400 mb-1">TIME REMAINING</div>
              <div className="text-lg font-mono text-blue-400 font-bold">
                {getCountdown(booking)}
              </div>
            </div>

            {/* Booking Details */}
            <div className="flex-1 space-y-2 text-sm">
              <DetailRow icon="🚗" label="Vehicle" value={booking.vehicle_type} />
              <DetailRow icon="📝" label="Type" value={booking.reservation_type} />
              <DetailRow icon="🆔" label="License" value={booking.license_no || "Not Provided"} />
              <DetailRow icon="🏙️" label="City" value={booking.city} />
              <DetailRow 
                icon="⏰" 
                label="Start Time" 
                value={new Date(booking.start_time).toLocaleString()} 
              />
              <DetailRow 
                icon="⏹️" 
                label="End Time" 
                value={new Date(booking.end_time).toLocaleString()} 
              />
              <DetailRow 
                icon="💰" 
                label="Amount" 
                value={`Rs. ${booking.amount}`} 
                highlight 
              />
            </div>

            {/* Action Button */}
            <div className="mt-4">
              {isGracePayable(booking) ? (
                <button
                  onClick={() => handleStripePayment(booking)}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 
                           text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 
                           transform hover:scale-105 hover:shadow-lg border border-green-400 
                           flex items-center justify-center gap-2 group text-sm"
                >
                  <span className="group-hover:scale-110 transition-transform">💳</span>
                  PAY NOW
                  <span className="group-hover:scale-110 transition-transform">🚀</span>
                </button>
              ) : (
                <div className={`text-center text-sm font-bold ${statusColor(booking.status)} py-2 border border-current rounded-lg`}>
                  {booking.status.toUpperCase()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DetailRow = ({ icon, label, value, highlight = false }) => (
    <div className="flex justify-between items-center py-1 border-b border-gray-700/50">
      <div className="flex items-center gap-2 text-gray-400">
        <span className="text-sm">{icon}</span>
        <span className="text-xs">{label}</span>
      </div>
      <div className={`text-right ${highlight ? 'text-green-400 font-bold' : 'text-white'} text-xs`}>
        {value}
      </div>
    </div>
  );

  return (
    <>
      <div className="mt-20 text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent text-left">
        Booking History
      </div>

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


      {/* Date Filter */}
<div className="mt-10 sm:flex gap-2 sm:gap-4 items-center ml-0 sm:ml-8 bg-gray-900 p-2 sm:p-4 rounded-lg border border-gray-700 w-fit">
  
  <div className="flex gap-4">
  <div className="flex flex-col text-sm text-gray-300">
    
    <label className="mb-1">From Date</label>
    <input
      type="date"
      value={fromDate}
      max={toDate ? toDate : ""}
      onChange={(e) => setFromDate(e.target.value)}
      disabled={statusFilter !== "None"}
      className="bg-gray-800 text-xs sm:text-lg text-white px-2 py-1 rounded border border-gray-600"
    />
  </div>

  <div className="flex flex-col text-sm text-gray-300">
    <label className="mb-1">To Date</label>
    <input
      type="date"
      value={toDate}
      onChange={(e) => setToDate(e.target.value)}
      disabled={statusFilter !== "None"}
      className="bg-gray-800 text-xs sm:text-lg text-white px-2 py-1 rounded border border-gray-600"
    />
  </div>
  </div>
  
   {/* Status Filter */}
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="bg-gray-800 text-sm sm:text-lg text-white px-2 py-1 mt-4 sm:mt-6 rounded border border-gray-600"
  >
    <option value="None">Filter by Status (None)</option>
    <option value="Booking Started">Booking Started</option>
    <option value="Booking Completed">Booking Completed</option>
    <option value="Payment Done - Waiting to start">Payment Done - Waiting to start</option>
    <option value="Pending Payment">Pending Payment</option>
  </select>
   
 
</div>


      {/* 3D Carousel */}
      <div className="mt-8 relative h-[520px] flex items-center justify-center">
        {sortedBookings.length === 0 ? (
          <div className="text-center text-gray-400">
            No bookings found
          </div>
        ) : (
          <>
            {/* Navigation Arrows */}
            <button
              onClick={prevCard}
              disabled={isAnimating || sortedBookings.length <= 1}
              className="absolute -left-4 sm:left-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 
                       border border-none sm:border-gray-600 rounded-full flex items-center justify-center 
                       text-white transition-all duration-300 transform hover:scale-110 
                       disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ←
            </button>

            <button
              onClick={nextCard}
              disabled={isAnimating || sortedBookings.length <= 1}
              className="absolute -right-4 sm:right-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 
                       border border-none sm:border-gray-600 rounded-full flex items-center justify-center 
                       text-white transition-all duration-300 transform hover:scale-110 
                       disabled:opacity-30 disabled:cursor-not-allowed"
            >
              →
            </button>

            {/* Carousel Container */}
            <div ref={carouselRef} className="relative w-full h-full flex items-center justify-center">
              {sortedBookings.map((booking, index) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  position={getCardPosition(index)}
                />
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="absolute -bottom-4 sm:bottom-2 left-1/2 transform -translate-x-1/2 z-40 flex gap-2">
              {sortedBookings.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true);
                      setCurrentIndex(index);
                      setTimeout(() => setIsAnimating(false), 600);
                    }
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-gradient-to-r from-green-400 to-blue-400 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            {/* Counter */}
            <div className="absolute -top-4 sm:top-2 right-2 z-40 bg-black/50 backdrop-blur-sm 
                          border border-gray-700 rounded px-2 py-1">
              <span className="text-gray-400 text-sm">
                {currentIndex + 1} / {sortedBookings.length}
              </span>
            </div>
          </>
        )}
      </div>
    </>
  );
}