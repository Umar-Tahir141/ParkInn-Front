import React, { useState } from "react";
import '../index.css'
import { useStateContext } from "./ContextProvider";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axiosClient from "./axiosClient";

export default function Paymentshistory() {

    const [selectedMethod, setSelectedMethod] = useState("card"); // default: card
    const { user } = useStateContext();
    const location = useLocation();
    const { amount, bookingId, bookingNumber } = location.state || {};
    const { setHasUnreadNotifications, setLastNotificationId } = useStateContext();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axiosClient.post(
      "http://127.0.0.1:8000/api/payments",
      {
        amount: amount,
        booking_number: bookingNumber,
        user_name: user.name, // optional
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("ACCESS_TOKEN")}`,
        },
      }
    );

    alert("✅ Payment successful!");
    console.log(response.data);
    navigate("/dashboard/payments");
    setHasUnreadNotifications(true);
    setLastNotificationId(`booking-${new Date().getTime()}`);
  } catch (error) {
    console.error("❌ Payment failed:", error.response?.data || error.message);
    alert("❌ Payment failed!");
  }
};

    if (!user) {
        return <Navigate to="/login" />;
    }

    return (
        <>
        <div className="mt-20 text-5xl font-robot">Select Payment Method</div>

        <div className="mt-10 flex space-x-4 font-roboto">
            <button onClick={() => setSelectedMethod("card")}
          className={`${
            selectedMethod === "card"
              ? "border border-green-500 scale-105"
              : ""
          } bg-[#141414] rounded-lg w-[160px] h-[100px] hover:scale-105 duration-300 cursor-pointer`}>
                <div className="flex flex-col items-center justify-center h-full space-y-2">
                <div className="flex items-center justify-center"><i className="fa-solid fa-credit-card text-2xl text-green-500"></i></div>
                <div className="text-center text-sm font-semibold">Credit Card/Debit Card</div>
                </div>
            </button>

            <button onClick={() => setSelectedMethod("bank")}
          className={`${
            selectedMethod === "bank"
              ? "border border-green-500 scale-105"
              : ""
          } bg-[#141414] rounded-lg w-[160px] h-[100px] hover:scale-105 duration-300 cursor-pointer`}>
                <div className="flex flex-col items-center justify-center h-full space-y-2">
                <div className="flex items-center justify-center"><i className="fa-solid fa-building-columns text-2xl text-green-500"></i></div>
                <div className="text-center text-sm font-semibold">Bank Transfer</div>
                </div>
            </button>

        </div>

        <div className="flex space-x-4">
            <div className="flex flex-col">

           {/* Card Form */}
         {selectedMethod === "card" && (
         <div id="CardMethod" className="bg-[#141414] border border-[#333333]  rounded-lg mt-4 p-10 w-[700px]">
            <div className="flex space-x-2">
                <i className="fa-brands fa-cc-visa text-2xl"></i>
                <i className="fa-brands fa-cc-mastercard text-2xl"></i>

            </div>

            <div className="mt-8">
       <form onSubmit={handleSubmit}>        
                {/* Card Number */}
        <div className="relative w-60 mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
              type="tel"
              minLength={16}
              maxLength={16}
              placeholder=" "
              required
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
              Card Number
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

        {/* Name on card */}
        <div className="relative w-60 mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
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
              Name on Card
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
        
        <div className="flex space-x-2">
        {/* Expiry Date */}
        <div className="relative w-60 mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
              type="text"
              placeholder=" "
              required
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
              Expiry Date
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

        {/* CVV */}
        <div className="relative w-32 mt-4 sm:w-36 pb-10">
          <div className="relative overflow-visible">
            <input
              type="tel"
              minLength={3}
              maxLength={3}
              required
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
              CVV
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

        <button
              type="submit"
              className="bg-green-500 rounded-lg py-4 px-10 ml-12 font-semibold hover:scale-105 duration-300 mt-4"
            >
              SUBMIT
            </button>

        </form> 


            </div>

         </div> )}
         
           {/* Bank Form */}
         {selectedMethod === "bank" && (
         <div id="BankMethod" className="bg-[#141414] border border-[#333333]  rounded-lg mt-4 p-10 w-[700px]">

            <div className="mt-8">
       <form>        
                {/* IBAN Number */}
        <div className="relative w-60 mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
              type="text"
              minLength={24}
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
              IBAN Number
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
        

        {/* CNIC Number */}
        <div className="relative w-32 mt-4 sm:w-72 pb-10">
          <div className="relative overflow-visible">
            <input
              type="tel"
              minLength={13}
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
              CNIC Number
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

        <button
              type="button"
              onClick={handleSubmit}
              className="bg-green-500 rounded-lg py-4 px-10 ml-12 font-semibold hover:scale-105 duration-300 mt-4"
            >
              SUBMIT
            </button>

        </form> 


            </div>

         </div> )}
         </div>

         <div className="bg-[#141414] border border-[#333333] mt-4 p-2 rounded-lg w-[230px] h-[140px]">
            <p className="text-3xl">Order Summary</p>
            <p className="mt-8 text-xl">Sub Total : {amount} </p>


         </div>



         </div>

        </>
        
    )
}
