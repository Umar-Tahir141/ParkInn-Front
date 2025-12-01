import React, { useEffect, useState, useRef } from "react";
import axiosClient from "./axiosClient";
import "../index.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Hero from "./assets/bill.png";

export default function Trackbillform() {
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

  
  const handleSearch = async (e) => {
  e.preventDefault();

  if (!searchBooking.trim()) return;

  try {
    const response = await axiosClient.get(`/manual-bookings/search/${searchBooking}`);
    const b = response.data;

    // Calculate elapsed and amount
    const now = new Date();
    let elapsed = "0h 0m";
    let amount = "0.00";

    if (b.start_time) {
      const start = new Date(b.start_time);

      if (b.status === "Checked Out" && b.end_time) {
        const end = new Date(b.end_time);
        const diffMinutes = Math.max(0, Math.floor((end - start) / 60000));
        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;
        elapsed = `${hours}h ${minutes}m`;
        amount = b.amount || (diffMinutes * 0.83).toFixed(2);
      } else {
        const diffMinutes = Math.max(0, Math.floor((now - start) / 60000));
        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;
        elapsed = `${hours}h ${minutes}m`;
        amount = (diffMinutes * 0.83).toFixed(2);
      }
    }

    setFilteredBookings([{ ...b, elapsed, amount }]);
    setSelectedBooking(null);
  } catch (error) {
    setFilteredBookings([]);
    alert("No booking found!");
  }
};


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
        relative transition-all duration-600 ease-out transform-gpu
  scale-100 z-30 opacity-100
  mb-10
`;

       
       

    return (
      <div className={cardClass}>
        <div className="w-fit sm:w-96 bg-gradient-to-br from-gray-900 via-[#0f0f0f] to-black border-2 border-gray-700 rounded-xl p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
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
    <div className="min-h-screen mt-2 px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="relative top-2 flex flex-col-reverse sm:flex sm:flex-row items-center justify-center space-x-0 sm:space-x-10">

  <div className="sm:h-[520px] sm:w-[520px] h-[410px]  flex flex-col justify-center   font-roboto space-y-4">

    <span className="text-green-500  text-xl sm:text-4xl">
      Track Your Parking Bill Instantly
    </span>

    <p className="text-left text-sm sm:text-lg">
      Did you park with us and receive a booking slip?
      Enter your <span className="text-blue-500 font-semibold">
        Booking Number
      </span> below to view your charges, parking duration, and payment
      status — no account needed.
    </p>

    <p className="text-left text-xs sm:text-sm">
      We make it easy for walk-in customers to access their parking
      information anytime. Just type the unique booking number given to you
      at check-in.
    </p>
    
    <form>
    <div className="sm:flex space-y-4 sm:space-y-0 items-center space-x-0 sm:space-x-6">
    <div className="relative w-60 sm:w-80">
      <div className="relative overflow-hidden">
        <input
          type="text"
          placeholder=" "
          value={searchBooking}
          onChange={(e) => setSearchBooking(e.target.value)}
          className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent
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
          Booking Number
        </label>

        <span
          className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left
          transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
          style={{
            background:
              "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
          }}
        />
      </div>
    </div>
    <button onClick={handleSearch} className="px-2 h-[45px] text-sm sm:text-lg rounded-lg bg-green-500 hover:cursor-pointer transform transition-transform duration-100 ease-in-out hover:scale-105">Check Bill</button>
    </div>
    </form>

  </div>

  <div className="w-[300px] h-[300px] mt-10 sm:mt-0 sm:w-[450px] sm:h-[520px] sm:flex sm:items-center sm:justify-center">
    <img src={Hero} alt="" className="max-h-full object-contain" />
  </div>

</div>
         

        
          <>
            <div className="mt-4  flex justify-center ">
  {filteredBookings.length === 0 ? (
    <p className="text-gray-500 text-center">
      Enter a booking number to check bill.
    </p>
  ) : (
    <BookingCard booking={filteredBookings[0]} position="center" />
  )}


</div>
<div className="h-10 relative"></div>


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
 