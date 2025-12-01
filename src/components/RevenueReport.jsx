import React, { useEffect, useState } from "react";
import axiosClient from "./axiosClient";
import "../index.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function RevenueReport() {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // KPIs
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [paidBookingsCount, setPaidBookingsCount] = useState(0);
  const [pendingBookingsCount, setPendingBookingsCount] = useState(0);
  const [avgRevenuePerBooking, setAvgRevenuePerBooking] = useState(0);

  // chart data
  const [revenueOverTime, setRevenueOverTime] = useState([]);
  const [revenueByCity, setRevenueByCity] = useState([]);
  const [revenueByType, setRevenueByType] = useState([]);
  const [revenueByStatus, setRevenueByStatus] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Admin endpoints — return all data
        const [bookingsRes, paymentsRes] = await Promise.all([
          axiosClient.get("/admin/bookings"), // should return all bookings
          axiosClient.get("/admin/payments"), // should return all payments
        ]);

        console.log("Raw bookings API response:", bookingsRes.data);
        console.log("Raw payments API response:", paymentsRes.data);

        const bookingsData = Array.isArray(bookingsRes.data) ? bookingsRes.data : [];
        const paymentsData = Array.isArray(paymentsRes.data) ? paymentsRes.data : [];

        setBookings(bookingsData);
        setPayments(paymentsData);

        computeAllMetrics(bookingsData, paymentsData);
      } catch (err) {
        console.error("Error fetching admin data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  function computeAllMetrics(bookingsData, paymentsData) {
    // Normalize numeric amounts safely
    const safeNum = (v) => {
      const n = parseFloat(v);
      return Number.isFinite(n) ? n : 0;
    };

    // 1) total revenue = sum of payments.amount
    const totalRev = paymentsData.reduce((s, p) => s + safeNum(p.amount), 0);

    // 2) bookings counts
    const totalBook = bookingsData.length;
    // paid bookings by booking.payment_status if present or by presence of payment
    const byBookingNumberPayments = {};
    paymentsData.forEach((p) => {
      const bn = String(p.booking_number ?? "");
      byBookingNumberPayments[bn] = (byBookingNumberPayments[bn] || 0) + safeNum(p.amount);
    });

    // Determine paid by either booking.payment_status === true OR having payment amount > 0
    let paidCount = 0;
    let pendingCount = 0;
    bookingsData.forEach((b) => {
      const bn = String(b.booking_number ?? "");
      const hasPaymentRecord = (byBookingNumberPayments[bn] || 0) > 0;
      const paidFlag = b.payment_status === true || hasPaymentRecord;
      if (paidFlag) paidCount++;
      else pendingCount++;
    });

    // 3) avg revenue per booking: choose totalRev / totalBookings (you can change to /paidCount if you prefer)
    const avgRev = totalBook > 0 ? totalRev / totalBook : 0;

    // 4) revenue over time (group payments by payment_time)
    const revTimeMap = {};
    paymentsData.forEach((p) => {
      const dt = p.payment_time ? new Date(p.payment_time) : new Date(p.created_at ?? Date.now());
      // use localeDateString for daily buckets (adjust if you want month/week)
      const key = dt.toLocaleDateString();
      revTimeMap[key] = (revTimeMap[key] || 0) + safeNum(p.amount);
    });
    const revTimeArr = Object.entries(revTimeMap)
      .map(([date, revenue]) => ({ date, revenue }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    // 5) revenue by city: match payment -> booking using booking_number, sum per booking.city
    const cityMap = {};
    bookingsData.forEach((b) => {
      const bn = String(b.booking_number ?? "");
      const city = b.city || "Unknown";
      const amountFromPaymentsForThisBooking = byBookingNumberPayments[bn] || 0;
      cityMap[city] = (cityMap[city] || 0) + amountFromPaymentsForThisBooking;
    });
    const cityArr = Object.entries(cityMap).map(([city, revenue]) => ({ city, revenue }));

    // 6) revenue by booking type (reservation_type)
    const typeMap = {};
    bookingsData.forEach((b) => {
      const bn = String(b.booking_number ?? "");
      const type = b.reservation_type || "Unknown";
      const amount = byBookingNumberPayments[bn] || 0;
      typeMap[type] = (typeMap[type] || 0) + amount;
    });
    const typeArr = Object.entries(typeMap).map(([type, value]) => ({ type, value }));

    // 7) revenue by status (Completed vs Pending) measured by money
    const statusMapMoney = { Completed: 0, Pending: 0 };
    bookingsData.forEach((b) => {
      const bn = String(b.booking_number ?? "");
      const amount = byBookingNumberPayments[bn] || 0;
      const isCompleted = (b.status || "").toLowerCase().includes("completed") || b.payment_status === true;
      if (isCompleted) statusMapMoney.Completed += amount;
      else statusMapMoney.Pending += amount;
    });
    const statusArr = [
      { name: "Completed", value: statusMapMoney.Completed },
      { name: "Pending", value: statusMapMoney.Pending },
    ];

    // console logs for debugging intermediate structures
    console.log("Payments grouped by booking_number (byBookingNumberPayments):", byBookingNumberPayments);
    console.log("Revenue over time (daily):", revTimeArr);
    console.log("Revenue by city:", cityArr);
    console.log("Revenue by type:", typeArr);
    console.log("Revenue by status (money):", statusArr);

    // set state
    setTotalRevenue(totalRev);
    setTotalBookings(totalBook);
    setPaidBookingsCount(paidCount);
    setPendingBookingsCount(pendingCount);
    setAvgRevenuePerBooking(avgRev);
    setRevenueOverTime(revTimeArr);
    setRevenueByCity(cityArr);
    setRevenueByType(typeArr);
    setRevenueByStatus(statusArr);
  }

  const COLORS = ["#4ade80", "#facc15", "#38bdf8", "#f87171", "#a78bfa", "#60a5fa"];

  // Futuristic Loader Component
  const FuturisticLoader = () => (
    <div className="min-h-screen bg-gradient-to-br  flex items-center justify-center">
      <div className="text-center">
        {/* Animated Orb */}
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse mx-auto shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-ping opacity-75"></div>
          </div>
          {/* Orb Rings */}
          <div className="absolute inset-0 border-4 border-blue-400 rounded-full animate-spin opacity-30"></div>
          <div className="absolute inset-4 border-2 border-purple-400 rounded-full animate-spin-reverse opacity-50"></div>
        </div>
        
        {/* Loading Text */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Loading Revenue Analytics
          </h2>
          <div className="flex justify-center space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
          <p className="text-gray-400 text-sm">Crunching numbers...</p>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <FuturisticLoader />;
  }

  return (
    <div className="min-h-screen  pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            REVENUE ANALYTICS
          </h1>
          <p className="text-gray-400 text-lg">Real-time financial insights and performance metrics</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <KPICard 
            title="Total Revenue" 
            value={`Rs. ${totalRevenue.toFixed(2)}`} 
            icon="💰" 
            gradient="from-green-500 to-emerald-500"
            delay="0"
          />
          <KPICard 
            title="Total Bookings" 
            value={totalBookings.toString()} 
            icon="📊" 
            gradient="from-blue-500 to-cyan-500"
            delay="100"
          />
          <KPICard 
            title="Paid Bookings" 
            value={paidBookingsCount.toString()} 
            icon="✅" 
            gradient="from-green-500 to-teal-500"
            delay="200"
          />
          <KPICard 
            title="Pending Bookings" 
            value={pendingBookingsCount.toString()} 
            icon="⏳" 
            gradient="from-yellow-500 to-orange-500"
            delay="300"
          />
        </div>

        {/* Average Revenue */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-sm border border-purple-400/30">
            <div className="text-sm text-gray-300 mb-2">Average Revenue per Booking</div>
            <div className="text-3xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              Rs. {avgRevenuePerBooking.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Charts Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
  {/* Revenue Over Time */}
  <ChartCard 
    title="Revenue Over Time" 
    chart={
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenueOverTime}>
          <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            stroke="#9CA3AF"
            tick={{ fontSize: 12 }}           // smaller ticks on mobile
          />
          <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ backgroundColor: 'rgba(17,24,39,0.9)', border: '1px solid #4B5563', borderRadius: '8px', backdropFilter: 'blur(10px)' }} />
          <Legend 
            wrapperStyle={{ fontSize: 12 }}   // smaller legend on mobile
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="url(#revenueGradient)" 
            strokeWidth={3}
            dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#EC4899' }}
          />
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    }
  />

  {/* Revenue by City */}
  <ChartCard 
    title="Revenue by City" 
    chart={
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={revenueByCity}>
          <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
          <XAxis dataKey="city" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ backgroundColor: 'rgba(17,24,39,0.9)', border: '1px solid #4B5563', borderRadius: '8px', backdropFilter: 'blur(10px)' }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="revenue" fill="url(#cityGradient)" radius={[4,4,0,0]} />
          <defs>
            <linearGradient id="cityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    }
  />

  {/* Revenue by Status */}
  <ChartCard 
    title="Revenue by Status" 
    chart={
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie 
            data={revenueByStatus} 
            dataKey="value" 
            nameKey="name" 
            cx="50%" 
            cy="50%" 
            outerRadius={68} 
            innerRadius={38}
            label={({ name, percent }) => (
              <text fontSize={10}>{`${name} (${(percent*100).toFixed(0)}%)`}</text>
            )}
            labelLine={false}
          >
            {revenueByStatus.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: 'rgba(17,24,39,0.9)', border: '1px solid #4B5563', borderRadius: '8px', backdropFilter: 'blur(10px)' }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    }
  />

  {/* Revenue by Booking Type */}
  <ChartCard 
    title="Revenue by Booking Type" 
    chart={
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie 
            data={revenueByType} 
            dataKey="value" 
            nameKey="type" 
            cx="50%" 
            cy="50%" 
            outerRadius={75} 
            innerRadius={40}
            label={({ type, percent }) => (
              <text fontSize={10}>{`${type} (${(percent*100).toFixed(0)}%)`}</text>
            )}
            labelLine={false}
          >
            {revenueByType.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[(idx+2) % COLORS.length]} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: 'rgba(17,24,39,0.9)', border: '1px solid #4B5563', borderRadius: '8px', backdropFilter: 'blur(10px)' }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    }
  />
</div>


      </div>
    </div>
  );
}

// Futuristic KPI Card Component
const KPICard = ({ title, value, icon, gradient, delay }) => (
  <div 
    className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl"
    style={{ animationDelay: `${delay}ms` }}
  >
    {/* Animated Background */}
    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
    
    {/* Glowing Border */}
    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} style={{
      filter: 'blur(12px)',
      zIndex: -1
    }}></div>

    {/* Main Card */}
    <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 group-hover:border-opacity-50 transition-all duration-500">
      {/* Animated Top Bar */}
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${gradient} animate-pulse`}></div>

      {/* Floating Icon */}
      <div className="text-3xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
        {icon}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="text-sm text-gray-400 font-medium">{title}</div>
        <div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          {value}
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="mt-4 w-full bg-gray-700 rounded-full h-1">
        <div className={`h-1 rounded-full bg-gradient-to-r ${gradient} animate-pulse`}></div>
      </div>
    </div>
  </div>
);

// Chart Card Component
const ChartCard = ({ title, chart }) => (
  <div className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
    {/* Animated Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-2xl group-hover:border-purple-500/30 transition-all duration-500"></div>
    
    {/* Glowing Effect */}
    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" style={{
      filter: 'blur(20px)',
      zIndex: -1
    }}></div>

    {/* Content */}
    <div className="relative z-10 p-6">
      <h3 className="text-lg font-semibold mb-4 text-white bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        {title}
      </h3>
      {chart}
    </div>
  </div>
);

// Add custom animations to global CSS
const GlobalStyles = () => (
  <style jsx global>{`
    @keyframes spin-reverse {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }
    .animate-spin-reverse {
      animation: spin-reverse 3s linear infinite;
    }
  `}</style>
);