import React, { useEffect, useState, useRef } from "react";
import axiosClient from "./axiosClient";
import "../index.css";
import { useStateContext } from "./ContextProvider";
import { Navigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Payments() {
  const { user } = useStateContext();
  const [payments, setPayments] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const receiptRef = useRef(null);
  const carouselRef = useRef(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");


  
  useEffect(() => {
  const today = new Date();
  const fiveDaysAgo = new Date();
  fiveDaysAgo.setDate(today.getDate() - 5);

  // Format to YYYY-MM-DD
  const format = (d) => d.toISOString().split("T")[0];

  setFromDate(format(fiveDaysAgo));
  setToDate(format(today));
}, []);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await axiosClient.get("http://127.0.0.1:8000/api/payments", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("ACCESS_TOKEN")}`,
          },
        });
        setPayments(response.data.payments);
      } catch (error) {
        console.error("Error fetching payments:", error);
      }
    };

    fetchPayments();
  }, []);

  const filteredPayments = [...payments]
  .filter((b) => {
    const bookingDate = new Date(b.payment_time);

    if (fromDate && bookingDate < new Date(fromDate)) return false;
    if (toDate && bookingDate > new Date(toDate + "T23:59:59")) return false;

    return true;
  });

  const sortedPayments = filteredPayments.sort((a, b) => b.id - a.id);

  // Sort newest first
  //const sortedPayments = [...payments].sort((a, b) => b.id - a.id);

  const nextCard = () => {
    if (isAnimating || sortedPayments.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % sortedPayments.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevCard = () => {
    if (isAnimating || sortedPayments.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + sortedPayments.length) % sortedPayments.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const getCardPosition = (index) => {
    const total = sortedPayments.length;
    const relativeIndex = (index - currentIndex + total) % total;
    
    if (relativeIndex === 0) return "center";
    if (relativeIndex === 1 || (currentIndex === 0 && index === total - 1)) return "right";
    if (relativeIndex === total - 1 || (currentIndex === total - 1 && index === 0)) return "left";
    return "hidden";
  };

  // PDF Download Function
  const handleDownloadPDF = async () => {
    const element = receiptRef.current;
    if (!element) return;

    const noPrintEls = element.querySelectorAll('.no-print');
    noPrintEls.forEach(el => el.style.display = 'none');

    const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: [canvas.width, canvas.height],
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Receipt_${selectedPayment.id}.pdf`);

    noPrintEls.forEach(el => el.style.display = '');
  };

  if (!user) return <Navigate to="/login" />;

  const PaymentCard = ({ payment, position }) => {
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
                  #{payment.id}
                </h2>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
              </div>
              <div className="text-sm font-semibold text-green-400">
                Payment Completed
              </div>
            </div>

            {/* Amount Display */}
            <div className="bg-black/50 border border-gray-700 rounded-lg p-2 mb-2 text-center">
              <div className="text-xs text-gray-400 mb-2">AMOUNT PAID</div>
              <div className="text-2xl font-mono text-green-400 font-bold">
                Rs. {payment.amount}
              </div>
            </div>

            {/* Payment Details */}
            <div className="flex-1 space-y-1 text-sm">
              <DetailRow icon="👤" label="Paid by" value={user.name} />
              <DetailRow icon="🔢" label="Booking No" value={payment.booking_number} />
              <DetailRow icon="📧" label="Payment No" value={payment.payment_number} />
              <DetailRow 
                icon="📅" 
                label="Date" 
                value={new Date(payment.payment_time).toLocaleDateString("en-PK")} 
              />
              <DetailRow 
                icon="⏰" 
                label="Time" 
                value={new Date(payment.payment_time).toLocaleTimeString("en-PK", { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })} 
              />
              <DetailRow 
                icon="🆔" 
                label="Transaction ID" 
                value={payment.id} 
              />
            </div>

            {/* Action Button */}
            <div className="mt-4">
              <button
                onClick={() => setSelectedPayment(payment)}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 
                         text-white font-bold py-3 rounded-lg transition-all duration-300 
                         transform hover:scale-105 hover:shadow-lg border border-green-400 
                         flex items-center justify-center gap-2 group text-sm"
              >
                <span className="group-hover:scale-110 transition-transform">🧾</span>
                VIEW RECEIPT
                <span className="group-hover:scale-110 transition-transform">📥</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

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
    <>
      <div className="mt-20 text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent text-left">
        Payment History
      </div>

      
      {/* Date Filter */}
<div className="mt-10 -ml-2 sm:ml-8 flex gap-4 items-center bg-gray-900 p-2 sm:p-4 rounded-lg border border-gray-700 w-fit sm:w-[420px]">

  <div className="flex flex-col text-sm text-gray-300">
    <label className="mb-1">From Date</label>
    <input
      type="date"
      value={fromDate}
      onChange={(e) => setFromDate(e.target.value)}
      className="text-xs sm:text-base bg-gray-800 text-white px-2 py-1 rounded border border-gray-600"
    />
  </div>

  <div className="flex flex-col text-sm text-gray-300">
    <label className="mb-1">To Date</label>
    <input
      type="date"
      value={toDate}
      onChange={(e) => setToDate(e.target.value)}
      className="text-xs sm:text-base bg-gray-800 text-white px-2 py-1 rounded border border-gray-600"
    />
  </div>

 
</div>

      
      
      {/* 3D Carousel */}
      <div className="mt-8 relative h-[520px] flex items-center justify-center">
        {sortedPayments.length === 0 ? (
          <div className="text-center text-gray-400">
            No payments found
          </div>
        ) : (
          <>
            {/* Navigation Arrows */}
            <button
              onClick={prevCard}
              disabled={isAnimating || sortedPayments.length <= 1}
              className="absolute -left-6 sm:left-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 
                       border border-none sm:border-gray-600 rounded-full flex items-center justify-center 
                       text-white transition-all duration-300 transform hover:scale-110 
                       disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ←
            </button>

            <button
              onClick={nextCard}
              disabled={isAnimating || sortedPayments.length <= 1}
              className="absolute -right-6 sm:right-2 z-40 w-10 h-10 bg-none sm:bg-gray-800 hover:bg-gray-700 
                       border border-none sm:border-gray-600 rounded-full flex items-center justify-center 
                       text-white transition-all duration-300 transform hover:scale-110 
                       disabled:opacity-30 disabled:cursor-not-allowed"
            >
              →
            </button>

            {/* Carousel Container */}
            <div ref={carouselRef} className="relative w-full h-full flex items-center justify-center">
              {sortedPayments.map((payment, index) => (
                <PaymentCard
                  key={payment.id}
                  payment={payment}
                  position={getCardPosition(index)}
                />
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="absolute -bottom-2 sm:bottom-2 left-1/2 transform -translate-x-1/2 z-40 flex gap-2">
              {sortedPayments.map((_, index) => (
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
                {currentIndex + 1} / {sortedPayments.length}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Receipt Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="relative">
            <div
              ref={receiptRef}
              className="bg-white text-gray-800 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden relative mx-auto transform scale-95 animate-scaleIn"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPayment(null)}
                className="absolute top-3 right-3 z-50 text-gray-500 hover:text-gray-700 text-lg transition-all duration-300 hover:scale-110 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-md"
              >
                ✕
              </button>

              {/* Header Gradient */}
              <div className="bg-gradient-to-r from-green-500 to-blue-500 p-4 text-center">
                <div className="bg-white rounded-full h-16 w-16 flex items-center justify-center p-2 mx-auto mb-2 shadow-lg">
                  <i className="fa-solid fa-check text-green-600 text-2xl"></i>
                </div>
                <h2 className="text-xl font-bold text-white">
                  Payment Successful
                </h2>
                <p className="text-white/80 text-xs mt-1">
                  TID: {selectedPayment.id}
                </p>
              </div>

              {/* Receipt Content */}
              <div className="p-5">
                {/* Amount */}
                <div className="text-center mb-4">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    Rs. {selectedPayment.amount}
                  </div>
                  <p className="text-gray-600 text-xs">Amount Paid</p>
                </div>

                {/* Transaction Details */}
                <div className="space-y-3 text-sm mb-4">
                  <DetailRowModal label="Date" value={new Date(selectedPayment.payment_time).toLocaleDateString("en-PK")} />
                  <DetailRowModal label="Time" value={new Date(selectedPayment.payment_time).toLocaleTimeString("en-PK", { hour: '2-digit', minute: '2-digit' })} />
                  <DetailRowModal label="Sender" value={user.name} />
                  <DetailRowModal label="Payment No" value={selectedPayment.payment_number} />
                  <DetailRowModal label="Booking No" value={selectedPayment.booking_number} />
                </div>

                {/* Security Badge */}
                <div className="border-t border-gray-200 pt-3 text-center">
                  <div className="flex items-center justify-center gap-2 text-gray-600 text-xs mb-2">
                    <i className="fa-solid fa-shield-halved text-green-500"></i>
                    Secured Transaction
                  </div>
                  <div className="flex justify-center gap-3">
                    <div className="text-gray-400 text-xs">
                      <i className="fa-solid fa-credit-card"></i> Card
                    </div>
                    <div className="text-gray-400 text-xs">
                      <i className="fa-solid fa-building-columns"></i> Bank
                    </div>
                  </div>
                </div>

                {/* Download Button */}
                <div className="flex justify-center mt-4">
                  <button
                    onClick={handleDownloadPDF}
                    className="no-print bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 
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

      {/* Add CSS animations */}
      <style>{`
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`}</style> 
    </>
  );
}

const DetailRowModal = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="font-medium text-gray-700 text-xs">{label}:</span>
    <span className="text-gray-900 font-semibold text-xs">{value}</span>
  </div>
);