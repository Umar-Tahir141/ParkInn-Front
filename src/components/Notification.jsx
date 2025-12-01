import React, { useEffect, useState } from "react";
import axiosClient from "./axiosClient";
import { useStateContext } from "./ContextProvider";
import { Navigate } from "react-router-dom";

export default function Notifications() {
  const {
    user,
    setHasUnreadNotifications,
    lastNotificationId,
    setLastNotificationId,
  } = useStateContext();

  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const notificationsPerPage = 7;

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const [bookingsRes, paymentsRes] = await Promise.all([
          axiosClient.get("/bookings", {
            headers: { Authorization: `Bearer ${localStorage.getItem("ACCESS_TOKEN")}` },
          }),
          axiosClient.get("/payments", {
            headers: { Authorization: `Bearer ${localStorage.getItem("ACCESS_TOKEN")}` },
          }),
        ]);

        setBookings(bookingsRes.data);
        setPayments(paymentsRes.data.payments);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchData();
  }, [user]);

  if (!user) return <Navigate to="/login" />;

  // ✅ Check if booking has a matching payment
  const isBookingPaid = (bookingNumber) =>
    payments.some((p) => p.booking_number === bookingNumber);

  // ✅ Combine all notifications
  const notifications = [
    // 🟡 Pending payments
    ...bookings
      .filter((b) => !isBookingPaid(b.booking_number) && b.status !== "Booking Expired")
      .map((b) => ({
        id: b.id,
        type: "pending",
        message: `Booking #${b.booking_number} has a pending payment. Please pay within 24 hours.`,
        time: b.created_at,
      })),

    // 🟢 Successful payments
    ...payments.map((p) => ({
      id: p.id,
      type: "payment",
      message: `Payment for booking #${p.booking_number} completed successfully.`,
      time: p.created_at,
    })),

    // 🔴 Expired bookings
    ...bookings
      .filter((b) => b.status === "Booking Expired")
      .map((b) => ({
        id: b.id,
        type: "expired",
        message: `Booking #${b.booking_number} has expired and is no longer active.`,
        time: b.updated_at || b.created_at,
      })),
  ];

  // ✅ Sort by newest
  const sortedNotifications = [...notifications].sort(
    (a, b) => new Date(b.time) - new Date(a.time)
  );

  // Detect new notifications
  useEffect(() => {
    if (sortedNotifications.length > 0) {
      const newestId = sortedNotifications[0].id;
      if (newestId !== lastNotificationId) {
        setHasUnreadNotifications(true);
        setLastNotificationId(newestId);
      }
    }
  }, [sortedNotifications]);

  // Mark as read when page opened
  useEffect(() => {
    if (bookings.length > 0 || payments.length > 0) {
      setHasUnreadNotifications(false);
    }
  }, [bookings, payments]);

  // ✅ Pagination logic
  const indexOfLast = currentPage * notificationsPerPage;
  const indexOfFirst = indexOfLast - notificationsPerPage;
  const currentNotifications = sortedNotifications.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(sortedNotifications.length / notificationsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">
            NOTIFICATIONS
          </h1>
          <p className="text-gray-400 text-lg">Stay updated with your booking activities</p>
        </div>

        {sortedNotifications.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            <div className="text-8xl mb-6 opacity-30 animate-pulse">🔔</div>
            <p className="text-xl mb-2 text-gray-300">No notifications yet</p>
            <p className="text-gray-500">Your notifications will appear here</p>
          </div>
        ) : (
          <>
            {/* Notifications Grid */}
            <div className="grid gap-6 mb-12">
              {currentNotifications.map((notification, index) => {
                const colorClasses =
                  notification.type === "pending"
                    ? {
                        from: "from-yellow-500 to-orange-500",
                        text: "text-yellow-400",
                        bg: "bg-yellow-500/20",
                        border: "border-yellow-500/30",
                        icon: "fa-triangle-exclamation",
                        label: "PENDING",
                      }
                    : notification.type === "expired"
                    ? {
                        from: "from-red-500 to-pink-600",
                        text: "text-red-400",
                        bg: "bg-red-500/20",
                        border: "border-red-500/30",
                        icon: "fa-ban",
                        label: "EXPIRED",
                      }
                    : {
                        from: "from-green-500 to-teal-500",
                        text: "text-green-400",
                        bg: "bg-green-500/20",
                        border: "border-green-500/30",
                        icon: "fa-circle-check",
                        label: "COMPLETED",
                      };

                return (
                  <div
                    key={`${notification.type}-${notification.id}`}
                    className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: "slideInUp 0.6s ease-out forwards",
                    }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-all duration-500 ${colorClasses.from}`}
                    ></div>

                    <div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-all duration-500 ${colorClasses.from}`}
                      style={{ filter: "blur(10px)", zIndex: -1 }}
                    ></div>

                    <div className="relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 group-hover:border-opacity-50 transition-all duration-500 overflow-hidden">
                      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${colorClasses.from} animate-pulse`}></div>

                      <div className={`p-3 rounded-xl ${colorClasses.bg} ${colorClasses.text}`}>
                        <i className={`fa-solid text-xl ${colorClasses.icon}`}></i>
                      </div>

                      <div className="flex-1 min-w-0 mt-4">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-lg text-white font-semibold truncate">
                            {notification.message}
                          </p>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${colorClasses.bg} ${colorClasses.text} border ${colorClasses.border}`}
                          >
                            {colorClasses.label}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <i className="fa-solid fa-clock text-xs"></i>
                            <span>
                              {new Date(notification.time).toLocaleString("en-US", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "numeric",
                                minute: "2-digit",
                                hour12: true,
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ✅ Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mb-10">
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800 transition ${
                    currentPage === 1 ? "opacity-40 cursor-not-allowed" : ""
                  }`}
                >
                  Prev
                </button>
                <span className="text-gray-400 text-sm">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800 transition ${
                    currentPage === totalPages ? "opacity-40 cursor-not-allowed" : ""
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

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
    </div>
  );
}
