import { useState, useRef, useEffect } from "react";
import "../index.css";
import axiosClient from "./axiosClient";
import { useStateContext } from "./ContextProvider";
import RegisterForm from "./registerform";
import { useNavigate } from "react-router-dom";

export default function Loginform() {
  const [showSignup, setShowSignup] = useState(false);
  const emailRef = useRef();
  const passwordRef = useRef();
  const { setUser, setToken } = useStateContext();
  const navigate = useNavigate();

  // ✅ If user is already logged in, redirect to home
  

  const handleLogin = (e) => {
  e.preventDefault();

  const userData = {
    email: emailRef.current.value,
    password: passwordRef.current.value,
  };

  axiosClient
    .post("/login", userData)
    .then(({ data }) => {
      // user is verified and login successful
      setUser(data.user);
      setToken(data.token);

      localStorage.setItem("ACCESS_TOKEN", data.token);
      localStorage.setItem("USER", JSON.stringify(data.user));

      alert("Login successful! ✅");

      setTimeout(() => {
        if (data.user.is_admin) {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }, 200);
    })
    .catch((err) => {
      if (err.response?.data?.requires_verification) {
        // 🚨 User is not verified → Redirect to OTP page
        alert("Please verify your account first.");

        navigate("/otpverification", {
          state: { email: err.response.data.email }
        });

        return;
      }

      alert("Login failed!");
    });
};

const handleGoogleLogin = () => {
  window.location.href = "http://localhost:8000/api/auth/google";
};





  // ✅ If signup mode, show RegisterForm
  if (showSignup) {
    return <RegisterForm onBack={() => setShowSignup(false)} />;
  }


  return (
    <>
    <div className="relative top-24 w-[90%] sm:w-[33%] mb-10 mx-auto bg flex flex-col items-center bg-[#151520] border border-[#2A2A35] rounded-2xl font-roboto py-[40px] px-[40px]">
      <i className="fa-solid fa-bolt text-6xl" style={{ color: "#00cbc4" }}></i>
      <div className="mt-8 space-y-4 text-center">
        <p className="text-white text-3xl">Sign in</p>
        <p className="text-white/60 text-sm">Access your account</p>
      </div>

      <form onSubmit={handleLogin} className="mt-16">
        {/* Email */}
        <div className="relative w-[80%] mx-auto sm:mx-0 sm:w-80">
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
        <div className="relative w-[80%] mx-auto sm:mx-0 sm:w-80 mt-10">
          <div className="relative overflow-hidden">
            <input
              ref={passwordRef}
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

        {/* Submit */}
        <button
          className="mt-10 w-[80%] block mx-auto sm:w-80 h-14 rounded-lg text-lg font-bold text-black"
          type="submit"
          style={{
            background:
              "linear-gradient(90deg, #22c55e 0%, #22c55e 30%, #009FF8 100%)",
          }}
        >
          Sign In
        </button>

        {/* OR divider */}
        <div className="flex items-center w-80 mt-14">
          <div className="flex-1 h-px bg-[linear-gradient(to_right,transparent,#2A2A35)]" />
          <span className="mx-3 text-white/60 text-sm">OR</span>
          <div className="flex-1 h-px bg-[linear-gradient(to_left,transparent,#2A2A35)]" />
        </div>

        {/* Social buttons */}
        <button onClick={handleGoogleLogin} className="w-[80%] mx-auto sm:mx-0 sm:w-80 flex justify-center items-center h-14 mt-8 rounded-lg border border-[#2A2A35] bg-[#1A1A25]">
          <i className="fa-brands fa-google text-green-500 text-xl mr-2"></i>
          <span className="text-white/60 text-sm">Continue with Google</span>
        </button>
        <button className="w-[80%] mx-auto sm:mx-0 sm:w-80 flex justify-center items-center h-14 mt-4 rounded-lg border border-[#2A2A35] bg-[#1A1A25]">
          <i className="fa-brands fa-apple text-green-500 text-2xl mr-2"></i>
          <span className="text-white/60 text-sm">Continue with Apple</span>
        </button>

        {/* Switch */}
        <div className="w-80 flex items-center justify-center mt-8">
          <span className="text-white/60 text-sm">
            New here?{" "}
            <button
              type="button"
              onClick={() => setShowSignup(true)}
              className="text-green-500"
            >
              Create an Account
            </button>
          </span>
        </div>
      </form>
    </div>
    <div className="h-24"></div>

    </>
  );
}