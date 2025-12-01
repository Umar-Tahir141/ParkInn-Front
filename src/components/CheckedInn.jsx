import React, { useEffect, useState, useRef } from "react";
import axiosClient from "./axiosClient";
import "../index.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function CheckedInBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const receiptRef = useRef(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchBooking, setSearchBooking] = useState("");
  const [filteredBookings, setFilteredBookings] = useState([]);
  

       useEffect(() => {
          const today = new Date();
          const fiveDaysAgo = new Date();
          fiveDaysAgo.setDate(today.getDate() - 5);
        
          const format = (d) => d.toISOString().split("T")[0];
        
          setFromDate(format(fiveDaysAgo));
          setToDate(format(today));
        }, []);

        useEffect(() => {
  let result = [...bookings];

  // 🔹 If search has a value, filter by booking number
  if (searchBooking.trim() !== "") {
    result = result.filter((b) =>
      b.booking_number.toString().includes(searchBooking.trim())
    );
  } else {
    // 🔹 Only apply date filter when search is empty
    if (fromDate) {
      result = result.filter(
        (b) => new Date(b.start_time) >= new Date(fromDate)
      );
    }
    if (toDate) {
      const to = new Date(toDate);
      to.setHours(23, 59, 59); // include the full day
      result = result.filter((b) => new Date(b.start_time) <= to);
    }
  }

  setFilteredBookings(result);
  setCurrentPage(0); // reset pagination when filters change
}, [bookings, searchBooking, fromDate, toDate]);


  useEffect(() => {
  const fetchBookings = async () => {
    try {
      const response = await axiosClient.get("/admin/manual-bookings");
      const data = response.data || [];

      // 🧩 Filter only relevant bookings
      const checked = data.filter(
        (b) => b.status === "Checked In" || b.status === "Checked Out"
      );

      // 🕒 Add elapsed + amount instantly
      const now = new Date();
      const updated = checked.map((b) => {
        if (!b.start_time) return { ...b, elapsed: "0h 0m", amount: "0" };
        const start = new Date(b.start_time);

        if (b.status === "Checked Out" && b.end_time) {
          const end = new Date(b.end_time);
          const diffMs = end - start;
          const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));
          const hours = Math.floor(diffMinutes / 60);
          const minutes = diffMinutes % 60;
          return {
            ...b,
            elapsed: `${hours}h ${minutes}m`,
            amount: b.amount || (diffMinutes * 0.83).toFixed(2),
          };
        }

        const diffMs = now - start;
        const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));
        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;
        const amount = (diffMinutes * 0.83).toFixed(2);
        return { ...b, elapsed: `${hours}h ${minutes}m`, amount };
      });

      const sorted = updated.sort((a, b) => b.id - a.id);
      setBookings(sorted);
    } catch (err) {
      console.error("❌ Fetch error:", err);
      alert("Error fetching bookings. See console.");
    } finally {
      setLoading(false);
    }
  };

  fetchBookings();
}, []);

// 🔹 Live update every minute
useEffect(() => {
  if (!bookings.length) return;

  const interval = setInterval(() => {
    setBookings((prev) =>
      prev.map((b) => {
        if (!b.start_time) return b;
        const start = new Date(b.start_time);
        const now = new Date();

        if (b.status === "Checked Out" && b.end_time) {
          const end = new Date(b.end_time);
          const diffMs = end - start;
          const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));
          const hours = Math.floor(diffMinutes / 60);
          const minutes = diffMinutes % 60;
          return {
            ...b,
            elapsed: `${hours}h ${minutes}m`,
            amount: b.amount || (diffMinutes * 0.83).toFixed(2),
          };
        }

        const diffMs = now - start;
        const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));
        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;
        const amount = (diffMinutes * 0.83).toFixed(2);
        return { ...b, elapsed: `${hours}h ${minutes}m`, amount };
      })
    );
  }, 60000);

  return () => clearInterval(interval);
}, [bookings]);

  // ✅ Checkout method
  const handleCheckout = async (booking) => {
    try {
      const now = new Date();
      const end_time = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");


      const start = new Date(booking.start_time);
      const diffMs = now - start;
      const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));
      const amount = (diffMinutes * 0.83).toFixed(2);

      await axiosClient.put(`/admin/manual-bookings/${booking.id}`, {
        status: "Checked Out",
        end_time,
        amount,
      });

      // Update UI instantly
      setBookings((prev) =>
        prev.map((b) =>
          b.id === booking.id
            ? { ...b, status: "Checked Out", end_time, amount }
            : b
        )
      );
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Error during checkout");
    }
  };

  // Pagination setup
  const CARDS_PER_PAGE = 6;
  const totalPages = Math.ceil(filteredBookings.length / CARDS_PER_PAGE);
  const startIndex = currentPage * CARDS_PER_PAGE;
  const currentCards = filteredBookings.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const nextCard = () => {
    if (isAnimating || currentCards.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((p) => (p + 1) % currentCards.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevCard = () => {
    if (isAnimating || currentCards.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((p) => (p - 1 + currentCards.length) % currentCards.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const nextPage = () => {
    if (isAnimating || currentPage >= totalPages - 1) return;
    setIsAnimating(true);
    setCurrentPage((p) => p + 1);
    setCurrentIndex(0);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevPage = () => {
    if (isAnimating || currentPage <= 0) return;
    setIsAnimating(true);
    setCurrentPage((p) => p - 1);
    setCurrentIndex(0);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const getCardPosition = (index) => {
    const total = currentCards.length;
    const relative = (index - currentIndex + total) % total;
    if (relative === 0) return "center";
    if (relative === 1 || (currentIndex === 0 && index === total - 1)) return "right";
    if (relative === total - 1 || (currentIndex === total - 1 && index === 0)) return "left";
    return "hidden";
  };

 // PDF Download Function
const handleDownloadPDF = async () => {
  const element = receiptRef.current;
  if (!element) return;

  // Hide elements that shouldn't appear in the PDF (like the download button)
  const noPrintEls = element.querySelectorAll('.no-print');
  noPrintEls.forEach((el) => (el.style.display = 'none'));

  // Capture the element as canvas
  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
  });

  const imgData = canvas.toDataURL('image/png');

  // Create PDF with same dimensions as captured element
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: [canvas.width, canvas.height],
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  // Add the captured image to the PDF
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

  // Save the PDF using booking number (fallback to timestamp if missing)
  pdf.save(
    `BookingReceipt_${selectedBooking?.booking_number || Date.now()}.pdf`
  );

  // Restore hidden elements
  noPrintEls.forEach((el) => (el.style.display = ''));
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
        : "scale-50 opacity-0"}
    `;

       
       

    return (
      <div className={cardClass}>
        <div className="sm:w-96 bg-gradient-to-br from-gray-900 via-[#0f0f0f] to-black border-2 border-gray-700 rounded-xl p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
          {/* Animated glow and pattern */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></div>
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-500 rounded-full opacity-10 blur-xl"></div>
          <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-purple-500 rounded-full opacity-10 blur-xl"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

          <div className="relative z-10 flex flex-col h-full">
            <div className="text-center mb-2">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  #{booking.booking_number}
                </h2>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
              </div>
              <div className="text-sm font-semibold text-yellow-400">{booking.status}</div>
            </div>

            <div className="bg-black/50 border border-gray-700 rounded-lg p-2 mb-2">
              <div className="text-xs text-gray-400 mb-2">BOOKING DETAILS</div>
              <div className="text-sm space-y-1">
                <div className="flex justify-between"><span className="text-gray-400">📍 Location</span><span>{booking.location}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">🚘 Vehicle</span><span>{booking.vehicle_type}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">🔢 License</span><span>{booking.license_no}</span></div>
              </div>
            </div>

            <div className="flex-1 text-sm space-y-2">
              <div className="flex justify-between border-b border-gray-700/50 py-1">
                <span className="text-gray-400">🕒 Start Time</span>
                <span>{new Date(booking.start_time).toLocaleString()}</span>
              </div>
              {/* Time or End Time */}
<div className="flex justify-between border-b border-gray-700/50 py-1">
  {booking.status === "Checked Out" ? (
    <>
      <span className="text-gray-400">⏰ End Time</span>
      <span className="text-blue-400 font-semibold">
        {booking.end_time
          ? new Date(booking.end_time).toLocaleString()
          : "—"}
      </span>
    </>
  ) : (
    <>
      <span className="text-gray-400">⏳ Time Elapsed</span>
      <span className="text-green-400 font-bold">
        {booking.elapsed || "Calculating..."}
      </span>
    </>
  )}
</div>

{/* Amount */}
<div className="flex justify-between border-b border-gray-700/50 py-1">
  <span className="text-gray-400">💰 Amount</span>
  <span className="text-green-400 font-bold">
    Rs{" "}
    {booking.status === "Checked Out"
      ? (booking.amount || "0.00")
      : (booking.amount || "Calculating...")}
  </span>
</div>
            </div>

            <div className="mt-4 flex justify-center">
  <div className="mt-4 w-full flex flex-col gap-3 justify-center">
  {/* 🧾 For Checked In */}
  {booking.status === "Checked In" && (
    <>
      {/* Booking Slip Button */}
      <button
        onClick={() => setSelectedBooking(booking)}
        className="relative w-full py-3 text-sm md:text-base rounded-lg text-white font-semibold 
        bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 
        transition-all duration-300 transform hover:scale-105 border border-blue-400 
        overflow-hidden group shadow-md"
      >
        <span className="absolute inset-0 border border-blue-400 opacity-0 group-hover:opacity-100 rounded-lg animate-pulse"></span>
        <span className="absolute top-0 left-[-150%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>
        <span className="relative z-10 flex items-center justify-center gap-2 text-sm md:text-base">
          🧾 BOOKING SLIP
        </span>
      </button>

      {/* Checkout Button */}
      <button
        onClick={() => handleCheckout(booking)}
        className="relative w-full py-3  text-sm md:text-base rounded-lg text-white font-semibold 
        bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 
        transition-all duration-300 transform hover:scale-105 border border-green-400 
        overflow-hidden group shadow-md"
      >
        <span className="absolute inset-0 border border-green-400 opacity-0 group-hover:opacity-100 rounded-lg animate-pulse"></span>
        <span className="absolute top-0 left-[-150%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>
        <span className="relative z-10 flex items-center justify-center gap-2 text-sm md:text-base">
          ✅ CHECK OUT
        </span>
      </button>
    </>
  )}

  {/* 📄 For Checked Out */}
  {booking.status === "Checked Out" && (
    <button
      onClick={() => setSelectedBooking(booking)}
      className="relative w-full py-3 text-sm md:text-base rounded-lg text-white font-semibold 
      bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 
      transition-all duration-300 transform hover:scale-105 border border-blue-400 
      overflow-hidden group shadow-md"
    >
      <span className="absolute inset-0 border border-blue-400 opacity-0 group-hover:opacity-100 rounded-lg animate-pulse"></span>
      <span className="absolute top-0 left-[-150%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>
      <span className="relative z-10 flex items-center justify-center gap-2 text-sm md:text-base">
        🧾 VIEW RECEIPT
      </span>
    </button>
  )}
</div>


</div>

          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen mt-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            CHECKED-IN BOOKINGS
          </h1>
          <p className="text-gray-400 text-sm">Monitor active parked vehicles and elapsed time</p>
        </div>

          {/* Date Filter */}
<div className="mt-10 -ml-6 sm:ml-8 sm:flex gap-4 items-center bg-gray-900 p-2 sm:p-4 rounded-lg border border-gray-700 w-fit">
  <div className="flex space-x-2">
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
   
   <div className="mt-4 sm:mt-10 mb-4 flex gap-4 items-center">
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
            <p className="mt-4">Loading bookings...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center text-gray-400 text-lg">
            <div className="text-6xl mb-4">🚗</div>
            <p>No Checked-In Vehicles</p>
          </div>
        ) : (
          <>
            <div className="relative h-[530px] flex items-center justify-center">
              <button onClick={prevCard} disabled={isAnimating} className="absolute -left-6 sm:left-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 border-none sm:border border-gray-600 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 disabled:opacity-30">←</button>
              <button onClick={nextCard} disabled={isAnimating} className="absolute -right-6 sm:right-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 border-none sm:border border-gray-600 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 disabled:opacity-30">→</button>
              <div ref={carouselRef} className="relative w-full h-full flex items-center justify-center">
                {currentCards.map((booking, index) => (
                  <BookingCard key={booking.id} booking={booking} position={getCardPosition(index)} />
                ))}
              </div>
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-2">
                <button onClick={prevPage} disabled={isAnimating || currentPage === 0} className="relative px-7 py-3 rounded-lg text-white font-semibold bg-gradient-to-br from-gray-800 to-black border border-cyan-500/40 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed overflow-hidden group hover:shadow-[0_0_18px_#00eaff] hover:scale-[1.08]">
                  <span className="absolute inset-0 border border-cyan-400/50 opacity-0 group-hover:opacity-100 rounded-lg animate-pulse"></span>
                  <span className="absolute top-0 left-[-150%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>
                  <span className="relative z-10 flex items-center gap-2">← Previous Page</span>
                </button>
                <button onClick={nextPage} disabled={isAnimating || currentPage === totalPages - 1} className="relative px-7 py-3 rounded-lg text-white font-semibold bg-gradient-to-br from-gray-800 to-black border border-purple-500/40 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed overflow-hidden group hover:shadow-[0_0_18px_#b400ff] hover:scale-[1.08]">
                  <span className="absolute inset-0 border border-purple-400/50 opacity-0 group-hover:opacity-100 rounded-lg animate-pulse"></span>
                  <span className="absolute top-0 left-[-150%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000"></span>
                  <span className="relative z-10 flex items-center gap-2">Next Page →</span>
                </button>
              </div>
            )}

                    {/* ✅ Receipt Modal correctly placed INSIDE return */}
        {/* Receipt Modal */}
{selectedBooking && (
  <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4">
    <div className="relative">
      <div
        ref={receiptRef}
        className="bg-white text-gray-800 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden relative mx-auto transform scale-95 animate-scaleIn"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedBooking(null)}
          className="no-print absolute top-3 right-3 z-50 text-gray-500 hover:text-gray-700 text-lg transition-all duration-300 hover:scale-110 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-md"
        >
          ✕
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4 text-center">
          <div className="bg-white rounded-full h-16 w-16 flex items-center justify-center p-2 mx-auto mb-2 shadow-lg">
            <i className="fa-solid fa-file-invoice text-blue-600 text-2xl"></i>
          </div>
          <h2 className="text-xl font-bold text-white">
            {selectedBooking.status === "Checked In"
              ? "Booking Slip"
              : "Payment Slip"}
          </h2>
          <p className="text-white/80 text-xs mt-1">
            Booking No: {selectedBooking.booking_number}
          </p>
        </div>

        {/* Receipt Content */}
        <div className="p-5 text-sm">
          <div className="space-y-3 mb-4">
            <DetailRowModal label="Location" value={selectedBooking.location} />
            <DetailRowModal
  label="Start Time"
  value={
    <>
      {new Date(selectedBooking.start_time).toLocaleDateString("en-PK", {
        dateStyle: "medium",
      })}
      <br />
      <span className="text-gray-600">
        {new Date(selectedBooking.start_time).toLocaleTimeString("en-PK", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </>
  }
/>

{selectedBooking.status === "Checked Out" && (
  <>
    <DetailRowModal
      label="End Time"
      value={
        selectedBooking.end_time ? (
          <>
            {new Date(selectedBooking.end_time).toLocaleDateString("en-PK", {
              dateStyle: "medium",
            })}
            <br />
            <span className="text-gray-600">
              {new Date(selectedBooking.end_time).toLocaleTimeString("en-PK", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </>
        ) : (
          "N/A"
        )
      }
    />
    {selectedBooking.amount && (
      <DetailRowModal
        label="Amount"
        value={`Rs. ${selectedBooking.amount}`}
      />
    )}
  </>
)}
            <DetailRowModal label="Status" value={selectedBooking.status} />
            
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-3 text-center">
            <div className="flex items-center justify-center gap-2 text-gray-600 text-xs mb-2">
              <i className="fa-solid fa-shield-halved text-blue-500"></i>
              Verified Booking
            </div>
            <div className="text-gray-400 text-xs">
              <i className="fa-solid fa-calendar-check"></i> Checked-in and Verified
            </div>
          </div>

          {/* Download Button */}
          <div className="flex justify-center mt-4">
            <button
              onClick={handleDownloadPDF}
              className="no-print bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 
                       text-white rounded-full py-2 px-6 text-sm font-semibold transition-all duration-300 
                       transform hover:scale-105 flex items-center gap-2 shadow-md"
            >
              <i className="fa-solid fa-download text-xs"></i>
              DOWNLOAD PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

          </>
        )}
      </div>
    </div>
);

}

const DetailRowModal = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="font-medium text-gray-700 text-xs">{label}:</span>
    <span className="text-gray-900 font-semibold text-xs">{value}</span>
  </div>
);
  

  



