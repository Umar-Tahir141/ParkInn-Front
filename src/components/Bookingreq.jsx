import React, { useEffect, useState, useRef } from "react";
import axiosClient from "./axiosClient";
import "../index.css";

export default function Bookingreq() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchBooking, setSearchBooking] = useState("");

 useEffect(() => {
  const today = new Date();
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(today.getDate() - 5);

  const format = (d) => d.toISOString().split("T")[0];

  setFromDate(format(fiveDaysAgo));
  setToDate(format(today));
}, []);

useEffect(() => {
  fetchRequests();
}, [fromDate, toDate, searchBooking]); // run whenever fromDate or toDate changes


  const fetchRequests = async () => {
    try {
      const response = await axiosClient.get("/admin/booking-requests/pending");
      console.log("API Response:", response.data);
      console.log("API Response:", response.data.map(b => b.status));

      const pendingRequests = response.data.filter(
        (req) => req.status === "Pending Payment" || req.status === "Payment Done - Waiting to start"
      );

 let filtered = pendingRequests;

// Apply search filter first
if (searchBooking.trim() !== "") {
  filtered = filtered.filter(req =>
    req.booking_number.toString().includes(searchBooking.trim())
  );
} else {
  // Apply date filters ONLY when search is empty
  if (fromDate) {
    const from = new Date(fromDate + "T00:00:00");
    filtered = filtered.filter(req => new Date(req.start_time) >= from);
  }

  if (toDate) {
    const to = new Date(toDate + "T23:59:59");
    filtered = filtered.filter(req => new Date(req.start_time) <= to);
  }
}

// Sort by ID descending
filtered.sort((a, b) => b.id - a.id);

setRequests(filtered);


    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateBooking = async (id, updatedData) => {
    try {
      await axiosClient.put(`/admin/bookings/${id}`, updatedData);
      fetchRequests();
    } catch (error) {
      console.error("Update Error:", error);
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Do you want to delete this request?")) return;
    try {
      await axiosClient.delete(`/admin/bookings/${id}`);
      fetchRequests();
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  const handleInputChange = (id, field, value) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, [field]: value } : req
      )
    );
  };

  // Pagination logic
  const CARDS_PER_PAGE = 6;
  const totalPages = Math.ceil(requests.length / CARDS_PER_PAGE);
  const startIndex = currentPage * CARDS_PER_PAGE;
  const currentCards = requests.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const nextCard = () => {
    if (isAnimating || currentCards.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % currentCards.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevCard = () => {
    if (isAnimating || currentCards.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + currentCards.length) % currentCards.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const nextPage = () => {
    if (isAnimating || currentPage >= totalPages - 1) return;
    setIsAnimating(true);
    setCurrentPage(prev => prev + 1);
    setCurrentIndex(0);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevPage = () => {
    if (isAnimating || currentPage <= 0) return;
    setIsAnimating(true);
    setCurrentPage(prev => prev - 1);
    setCurrentIndex(0);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const goToPage = (pageIndex) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentPage(pageIndex);
    setCurrentIndex(0);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const goToCard = (cardIndex) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(cardIndex);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const getCardPosition = (index) => {
    const total = currentCards.length;
    const relativeIndex = (index - currentIndex + total) % total;
    
    if (relativeIndex === 0) return "center";
    if (relativeIndex === 1 || (currentIndex === 0 && index === total - 1)) return "right";
    if (relativeIndex === total - 1 || (currentIndex === total - 1 && index === 0)) return "left";
    return "hidden";
  };

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString("en-PK", {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatForInput = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const iso = date.toISOString();      // "2025-11-01T14:30:00.000Z"
  return iso.slice(0,16);             // "2025-11-01T14:30"
};

  const BookingCard = ({ request, position }) => {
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
        <div className="sm:w-96 sm:h-[full] bg-gradient-to-br from-gray-900 via-[#0f0f0f] to-black 
                      border-2 border-gray-700 rounded-xl p-6 shadow-2xl 
                      backdrop-blur-sm relative overflow-hidden group hover:border-blue-500/50 
                      transition-all duration-300">
          {/* Animated background elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></div>
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-500 rounded-full opacity-10 blur-xl"></div>
          <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-purple-500 rounded-full opacity-10 blur-xl"></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

          <div className="relative z-10 h-full flex flex-col">
            {/* Header */}
            <div className="text-center mb-2">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  #{request.booking_number}
                </h2>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
              </div>
              <div className="text-sm font-semibold text-yellow-400">
                {request.status}
              </div>
            </div>

            {/* User Info */}
            <div className="bg-black/50 border border-gray-700 rounded-lg p-1 mb-2">
              <div className="text-xs text-gray-400 mb-2">USER INFORMATION</div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">User ID:</span>
                  <span className="text-white font-mono">{request.user_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Email:</span>
                  <span className="text-white text-xs truncate">{request.email}</span>
                </div>
              </div>
            </div>

            {/* Booking Details */}
            <div className="flex-1 space-y-2 text-sm mb-4">
              <EditableField 
                label="🚗 Vehicle Type" 
                value={request.vehicle_type}
                onChange={(value) => handleInputChange(request.id, "vehicle_type", value)}
                type="text"
              />
              <EditableField 
                label="🆔 License No" 
                value={request.license_no}
                onChange={(value) => handleInputChange(request.id, "license_no", value)}
                type="text"
              />
              <DetailRow icon="🏙️" label="City" value={request.city} />
              <EditableField 
                label="⏰ Start Time" 
                value={formatForInput(request.start_time)}
                onChange={(value) => handleInputChange(request.id, "start_time", value)}
                type="datetime-local"
              />
              <EditableField 
                label="⏹️ End Time" 
                value={formatForInput(request.end_time)}
                onChange={(value) => handleInputChange(request.id, "end_time", value)}
                type="datetime-local"
              />
              <DetailRow icon="💰" label="Amount" value={`${request.amount} Rs`} highlight />
              
              {/* Status Select */}
              <div className="flex items-center justify-between py-2 border-b border-gray-700/50">
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="text-sm">📊</span>
                  <span className="text-xs">Status</span>
                </div>
                <select
                  className="bg-gray-800 text-white text-xs p-1 rounded border border-gray-600 focus:border-blue-500 outline-none"
                  value={request.status}
                  onChange={(e) => handleInputChange(request.id, "status", e.target.value)}
                >
                  <option value="Pending Payment">Pending Payment</option>
                  <option value="Payment Done - Waiting to Start">Payment Done - Waiting to Start</option>
                  <option value="Checked In">Checked In</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => updateBooking(request.id, request)}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 
                         text-white font-bold py-3 rounded-lg transition-all duration-300 
                         transform hover:scale-105 hover:shadow-lg border border-blue-400 
                         flex items-center justify-center gap-2 group"
              >
                <span className="group-hover:scale-110 transition-transform">💾</span>
                UPDATE
                <span className="group-hover:scale-110 transition-transform">🚀</span>
              </button>
              
              <button
                onClick={() => deleteBooking(request.id)}
                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 
                         text-white font-bold py-3 rounded-lg transition-all duration-300 
                         transform hover:scale-105 hover:shadow-lg border border-red-400 
                         flex items-center justify-center gap-2 group"
              >
                <span className="group-hover:scale-110 transition-transform">🗑️</span>
                DELETE
                <span className="group-hover:scale-110 transition-transform">💥</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const EditableField = ({ label, value, onChange, type = "text" }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-700/50">
      <div className="flex items-center gap-2 text-gray-400">
        <span className="text-xs">{label.split(' ')[0]}</span>
        <span className="text-xs">{label.split(' ').slice(1).join(' ')}</span>
      </div>
      {type === "datetime-local" ? (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-gray-800 text-white text-xs p-1 rounded border border-gray-600 focus:border-blue-500 outline-none w-32"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-gray-800 text-white text-xs p-1 rounded border border-gray-600 focus:border-blue-500 outline-none w-24"
        />
      )}
    </div>
  );

  const DetailRow = ({ icon, label, value, highlight = false }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-700/50">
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
    
    <div className="min-h-screen pt-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            BOOKING REQUESTS
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm">Manage and review pending booking requests</p>
        </div>


        {/* Date Filter */}
<div className="mt-10 -ml-6 sm:ml-8 sm:flex gap-4 items-center bg-gray-900 p-2 sm:p-4 rounded-lg border border-gray-700 w-fit">
  <div className="flex gap-2">
  <div className="flex flex-col text-sm text-gray-300">
    <label className="mb-1">From Date</label>
    <input
      type="date"
      value={fromDate}
      onChange={(e) => setFromDate(e.target.value)}
      className="text-xs sm:text-lg bg-gray-800 text-white px-2 py-1 rounded border border-gray-600"
    />
  </div>

  <div className="flex flex-col text-sm text-gray-300">
    <label className="mb-1">To Date</label>
    <input
      type="date"
      value={toDate}
      onChange={(e) => setToDate(e.target.value)}
      className="text-xs sm:text-lg bg-gray-800 text-white px-2 py-1 rounded border border-gray-600"
    />
  </div>
  </div>
   
   <div className="mt-6 sm:mt-10 mb-4 flex gap-4 items-center">
  <input
    type="text"
    placeholder="Search by Booking Number..."
    value={searchBooking}
    onChange={(e) => setSearchBooking(e.target.value)}
    className="text-sm sm:text-lg bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-green-500 focus:ring-0 outline-none w-64"
  />
</div>

 
</div>

        {loading ? (
          <div className="text-center text-gray-400 text-lg">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4">Loading requests...</p>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center text-gray-400 text-lg">
            <div className="text-6xl mb-4">📭</div>
            <p>No Pending Requests</p>
            <p className="text-sm text-gray-500 mt-2">All booking requests have been processed</p>
          </div>
        ) : (
          <>


          
            

            {/* 3D Carousel */}
            <div className="relative h-[650px] flex items-center justify-center">
              {/* Navigation Arrows */}
              <button
                onClick={prevCard}
                disabled={isAnimating || currentCards.length <= 1}
                className="absolute -left-10 sm:left-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 
                         border border-none sm:border-gray-600 rounded-full flex items-center justify-center 
                         text-white transition-all duration-300 transform hover:scale-110 
                         disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ←
              </button>

              <button
                onClick={nextCard}
                disabled={isAnimating || currentCards.length <= 1}
                className="absolute -right-10 sm:right-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 
                         border border-none sm:border-gray-600 rounded-full flex items-center justify-center 
                         text-white transition-all duration-300 transform hover:scale-110 
                         disabled:opacity-30 disabled:cursor-not-allowed"
              >
                →
              </button>

              {/* Carousel Container */}
              <div ref={carouselRef} className="relative w-full h-full flex items-center justify-center">
                {currentCards.map((request, index) => (
                  <BookingCard
                    key={request.id}
                    request={request}
                    position={getCardPosition(index)}
                  />
                ))}
              </div>

              {/* Card Dots */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-40 flex gap-2">
                {currentCards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToCard(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-gradient-to-r from-blue-400 to-purple-400 scale-125' 
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Page Navigation */}
{totalPages > 1 && (
  <div className="flex justify-center items-center gap-6 mt-10">

    {/* Previous Page Button */}
    <button
      onClick={prevPage}
      disabled={isAnimating || currentPage === 0}
      className="relative px-7 py-3 rounded-lg text-white font-semibold
                 bg-gradient-to-br from-gray-800 to-black border border-cyan-500/40
                 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed
                 overflow-hidden group hover:shadow-[0_0_18px_#00eaff] hover:scale-[1.08]"
    >
      {/* Glow Border Animation */}
      <span className="absolute inset-0 border border-cyan-400/50 opacity-0 
                       group-hover:opacity-100 rounded-lg animate-pulse"></span>

      {/* Shine Swipe Effect */}
      <span className="absolute top-0 left-[-150%] w-full h-full 
                       bg-gradient-to-r from-transparent via-white/10 to-transparent
                       skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>

      {/* Label */}
      <span className="relative z-10 flex items-center gap-2">
        <i className="fa-solid fa-chevron-left group-hover:-translate-x-1 transition-all duration-300"></i>
        Previous Page
      </span>
    </button>

    {/* Next Page Button */}
    <button
      onClick={nextPage}
      disabled={isAnimating || currentPage === totalPages - 1}
      className="relative px-7 py-3 rounded-lg text-white font-semibold
                 bg-gradient-to-br from-gray-800 to-black border border-purple-500/40
                 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed
                 overflow-hidden group hover:shadow-[0_0_18px_#b400ff] hover:scale-[1.08]"
    >
      {/* Glow Border Animation */}
      <span className="absolute inset-0 border border-purple-400/50 opacity-0 
                       group-hover:opacity-100 rounded-lg animate-pulse"></span>

      {/* Shine Swipe Effect */}
      <span className="absolute top-0 left-[-150%] w-full h-full 
                       bg-gradient-to-r from-transparent via-white/10 to-transparent
                       skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>

      {/* Label */}
      <span className="relative z-10 flex items-center gap-2">
        Next Page
        <i className="fa-solid fa-chevron-right group-hover:translate-x-1 transition-all duration-300"></i>
      </span>
    </button>

  </div>
)}

          </>
        )}
      </div>
    </div>
  );
}