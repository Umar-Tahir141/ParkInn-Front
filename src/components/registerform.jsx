import { useRef, useState } from "react";
import axiosClient from "./axiosClient";
import { useStateContext } from "./ContextProvider";
import { useNavigate } from "react-router-dom";



export default function RegisterForm({ onBack }) {
  const navigate = useNavigate();
  const fullnameRef = useRef();
  const phoneRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const genderRef = useRef();
  const { setUser, setToken } = useStateContext();


 const [phone, setPhone] = useState("");
const [error, setError] = useState("");

  const [password, setPassword] = useState("");
  const [passworderror, setPassworderror] = useState("");
  const [focused, setFocused] = useState(false); // Track if field is focused
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmError, setConfirmError] = useState(""); 

  
  

   const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    // Validate only after the field has been touched
    if (focused) {
      if (!/(?=.*[A-Z])/.test(value)) {
        setPassworderror("Password must contain at least one uppercase letter.");
      } else if (!/(?=.*[0-9])/.test(value)) {
        setPassworderror("Password must contain at least one number.");
      } else {
        setPassworderror("");
      }
    }

    // ✅ Move confirm-password check inside here
  if (confirmPassword && value !== confirmPassword) {
    setConfirmError("Passwords do not match.");
  } else {
    setConfirmError("");
  }
  };

  
  // 🔹 Handle Confirm Password input
  const handleConfirmChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);

    if (value !== password) {
      setConfirmError("Passwords do not match.");
    } else {
      setConfirmError("");
    }
  };

  

  const handleFocus = () => setFocused(true);
  const handleBlur = () => {
    setFocused(false);
    setPassworderror(""); // 👈 Hide error when user leaves the field
    
  };

  


const validatePhone = (value) => {
  // Allow only digits
  const cleaned = value.replace(/\D/g, "");

  // Live validation
  if (cleaned.length > 0 && cleaned[0] !== "3") {
    setError("Invalid number, Try again");
  } else if (cleaned.length > 1 && !/[012347]/.test(cleaned[1])) {
    setError("Invalid number, Try Again");
  } else if (cleaned.length === 10) {
    // full length check (optional)
    setError("");
  } else if (cleaned.length > 10) {
    setError("Invalid number, Try Again");
  } else {
    setError("");
  }

  setPhone(cleaned); // ✅ semicolon here
}; // ✅ close the function properly




  const handleRegister = async (e) => {
  e.preventDefault();

  const userData = {
    name: fullnameRef.current.value,
    phone: phoneRef.current.value,
    email: emailRef.current.value,
    password: passwordRef.current.value,
    password_confirmation: confirmPasswordRef.current.value,
    gender: genderRef.current.value,
  };

  try {
    // ✅ Send register request
    const { data } = await axiosClient.post("/register", userData);

    // ✅ Show success popup
    alert("Account created successfully! Please log in with your credentials.");
    navigate("/otpverification", { state: { email: userData.email } });
  } catch (err) {
    console.error(err.response?.data || err);
    alert("Registration failed!");
  }
};

  return (
    <>
    <div className="relative top-24 w-[90%] sm:w-[33%] mb-10 mx-auto bg flex flex-col items-center bg-[#151520] border border-[#2A2A35] rounded-2xl font-roboto py-[40px] px-[40px]">
      <i className="fa-solid fa-bolt text-6xl" style={{ color: "#00cbc4" }}></i>
      <div className="mt-8 space-y-4 text-center">
        <p className="text-white text-3xl">Create Account</p>
        <p className="text-white/60 text-sm">Join us and get started</p>
      </div>

      <form onSubmit={handleRegister} className="mt-10 space-y-10 w-full flex flex-col items-center">
        {/* Full Name */}
        <div className="relative w-60 sm:w-80">
          <div className="relative overflow-hidden">
            <input
              ref={fullnameRef}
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
              Full Name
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

        {/* Phone */}
        <div className="relative w-60  sm:mx-0 sm:w-80 mt-6"> 
        <span className="absolute left-4 top-[35px] -translate-y-1/2 text-white select-none"> +92 </span> 
        <input ref={phoneRef} type="tel" maxLength={10} pattern="3[012347][0-9]{8}"  onChange={(e) => validatePhone(e.target.value)} placeholder=" "  className=" peer w-full h-14 pl-14 pr-4 bg-[#1A1A25] text-white rounded-lg pt-6 pb-2 border-0 outline-none focus:outline-none focus:ring-0 shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] border-b border-[#2A2A35] focus:border-b-transparent transition-all duration-200 ease-out " />
        <label className=" absolute left-14 top-[35px] -translate-y-1/2 text-gray-400 pointer-events-none transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-500 peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs " > Phone Number </label>
        <span className=" pointer-events-none absolute left-0 bottom-0 h-[3px] w-full opacity-0 scale-x-0 origin-left transition-all duration-200 ease-out peer-focus:opacity-100 peer-focus:scale-x-100 " style={{ background: 'linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)', zIndex: 10, }} /> 
        </div>
        {error && <span className="text-red-500 text-xs">{error}</span>}

        {/* Email */}
        <div className="relative w-60 sm:w-80">
          <div className="relative overflow-hidden">
            <input
              ref={emailRef}
              type="email"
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
              Email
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

        {/* Password */}
        <div className="relative w-60 sm:w-80">
          <div className="relative overflow-hidden">
            <input
              ref={passwordRef}
              type="password"
              placeholder=" "
              pattern="^(?=.*[A-Z])(?=.*\d).+$"
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange= {handlePasswordChange}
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
              Password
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

        {passworderror && <p className="text-red-500 text-xs mt-1">{passworderror}</p>}

        {/* Confirm Password */}
        <div className="relative w-60 sm:w-80">
          <div className="relative overflow-hidden">
            <input
              ref={confirmPasswordRef}
              value={confirmPassword}
              onChange={handleConfirmChange}
              type="password"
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
              Confirm Password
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

        {confirmError && (
        <p className="text-red-500 text-sm mt-1">{confirmError}</p>
      )}

        {/* Gender */}
        <div className="relative w-60 sm:w-80">
          <select
            ref={genderRef}
            className="w-full h-14 rounded-lg bg-[#1A1A25] text-white/60 px-4 border border-[#2A2A35] outline-none focus:border-green-500"
          >
            <option value="" className="text-white/60">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Submit */}
        <button
          className="mt-4 w-60 block sm:w-80 h-14 rounded-lg text-lg font-bold text-black"
          type="submit"
          style={{
            background:
              "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
          }}
        >
          Sign Up
        </button>

        {/* OR divider */}
        <div className="flex items-center w-80 mt-10">
          <div className="flex-1 h-px bg-[linear-gradient(to_right,transparent,#2A2A35)]" />
          <span className="mx-3 text-white/60 text-sm">OR</span>
          <div className="flex-1 h-px bg-[linear-gradient(to_left,transparent,#2A2A35)]" />
        </div>

        {/* Social buttons */}
        <div className="flex flex-col items-center w-full mt-8 gap-3">
        <button className="w-60 sm:w-80 flex justify-center items-center h-14 mt-8 rounded-lg border border-[#2A2A35] bg-[#1A1A25]">
          <i className="fa-brands fa-google text-green-500 text-xl mr-2"></i>
          <span className="text-white/60 text-sm">Continue with Google</span>
        </button>
        <button className="w-60 sm:w-80 flex justify-center items-center h-14 mt-2 rounded-lg border border-[#2A2A35] bg-[#1A1A25]">
          <i className="fa-brands fa-apple text-green-500 text-2xl mr-2"></i>
          <span className="text-white/60 text-sm">Continue with Apple</span>
        </button>
        </div>
        {/* Switch to login */}
        <div className="w-80 flex items-center justify-center mt-8">
          <span className="text-white/60 text-sm">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onBack}
              className="text-green-500"
            >
              Sign In
            </button>
          </span>
        </div>
      </form>
    </div>

    <div className="h-24"></div>

    </>
    
  );
}