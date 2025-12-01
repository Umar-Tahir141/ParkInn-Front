import { useRef, useState } from "react";
import axiosClient from "./axiosClient";
import { useStateContext } from "./ContextProvider";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Otpverification() {
  const otpRef = useRef();
  const { setCurrentUser, setUserToken } = useStateContext();
  const [error, setError] = useState(null);
  const location = useLocation();
  const email = location.state?.email; // get email from previous page
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  const otpValue = Array.from(otpRef.current.querySelectorAll("input"))
    .map((input) => input.value)
    .join("");

  console.log({ email, otp: otpValue }); // ✅ fixed

  try {
    const { data } = await axiosClient.post("/verify-otp", {
      email,
      otp: otpValue,
    });

    alert(data.message);
    navigate("/login");
    // Optionally save user info and redirect
  } catch (err) {
    setError(err.response?.data?.message || "OTP verification failed.");
  }
};

const handleResend = () => {
  axiosClient.post("/resend-otp", { email })
    .then((res) => {
      alert("OTP resent!");
      setTimer(600); // reset timer
    })
    .catch(() => alert("Failed to resend OTP"));
};



  return ( <>
  
  <div className="relative top-20 w-[90%] sm:w-[33%] mb-10 mx-auto bg flex flex-col items-center bg-[#151520] border border-[#2A2A35] rounded-2xl font-roboto py-[40px] px-[40px]">
      <i className="fa-solid fa-bolt text-6xl" style={{ color: "#00cbc4" }}></i>
      <div className="mt-8 space-y-4 text-center">
        <p className="text-white text-3xl">Verify</p>
        <p className="text-white/60 text-sm">Your OTP Code was sent to you via email</p>
      </div>
      <div className="mt-4">

        <form onSubmit={handleSubmit}>
         <div  ref={otpRef} className="flex space-x-4">   
              {/* 1st digit */}
        <div className="relative w-6 sm:w-10">
          <div className="relative overflow-hidden">
            <input
              type="text"
               maxLength="1"
               pattern="[0-9]"
               inputMode="numeric"
               onInput={(e) => {
               e.target.value = e.target.value.replace(/[^0-9]/g, ""); // allow only digits
                }}
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

         {/* 2nd digit */}
        <div className="relative w-6 sm:w-10">
          <div className="relative overflow-hidden">
            <input
              type="text"
               maxLength="1"
               pattern="[0-9]"
               inputMode="numeric"
               onInput={(e) => {
               e.target.value = e.target.value.replace(/[^0-9]/g, ""); // allow only digits
                }}
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

         {/* 3rd digit */}
        <div className="relative w-6 sm:w-10">
          <div className="relative overflow-hidden">
            <input
              type="text"
               maxLength="1"
               pattern="[0-9]"
               inputMode="numeric"
               onInput={(e) => {
               e.target.value = e.target.value.replace(/[^0-9]/g, ""); // allow only digits
                }}
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

         {/* 4th digit */}
        <div className="relative w-6 sm:w-10">
          <div className="relative overflow-hidden">
            <input
              type="text"
               maxLength="1"
               pattern="[0-9]"
               inputMode="numeric"
               onInput={(e) => {
               e.target.value = e.target.value.replace(/[^0-9]/g, ""); // allow only digits
                }}
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

         {/* 5th digit */}
        <div className="relative w-6 sm:w-10">
          <div className="relative overflow-hidden">
            <input
              type="text"
               maxLength="1"
               pattern="[0-9]"
               inputMode="numeric"
               onInput={(e) => {
               e.target.value = e.target.value.replace(/[^0-9]/g, ""); // allow only digits
                }}
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            
            <span
              className="pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
              }}
            />
          </div>
        </div>

         {/* 6th digit */}
        <div className="relative w-6 sm:w-10">
          <div className="relative overflow-hidden">
            <input
              type="text"
               maxLength="1"
               pattern="[0-9]"
               inputMode="numeric"
               onInput={(e) => {
               e.target.value = e.target.value.replace(/[^0-9]/g, ""); // allow only digits
                }}
              placeholder=" "
              className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
              shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
              border-b border-[#2A2A35] 
              focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
              focus:border-b-transparent transition-all duration-200 ease-out"
            />
            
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

        {/* verify */}
        <button
          className="mt-6 w-60 block sm:w-80 h-14 rounded-lg text-lg font-bold text-black"
          type="submit"
          style={{
            background:
              "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
          }}
        >
          Verify
        </button>
        </form>
        <div className="mt-8 items-center justify-center flex"><p className="text-white/60 text-sm">Didn't receive the OTP? <button onClick={handleResend} className="text-green-500 text-sm underline">Resend</button></p></div>

      </div>
      </div>
  
  
  </> )



}