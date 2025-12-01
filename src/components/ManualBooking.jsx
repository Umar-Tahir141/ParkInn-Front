import '../index.css'
import { useStateContext } from "./ContextProvider";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import axiosClient from "./axiosClient";
import React, { useEffect, useRef, useState } from "react";
import lhr from "./assets/Lahore-ParkingLot.jpg";
import isl from "./assets/Parking-Islamabad.jpeg";
import khi from "./assets/Karachi-Parking.jpeg";
import mlt from "./assets/Multan-Parking.jpeg";

export default function ManualBookings () {

    const handleCheckIn = async (e) => {
    e.preventDefault();

    // 🕒 Round current time to nearest hour
    const now = new Date();
    
    const formattedStartTime = formatDatee(now);

    const bookingData = {
      location: City,
      start_time: formattedStartTime,
      vehicle_type: vehicle,
      license_no: lisno,
      status: "Checked In",
    };

    try {
      const response = await axiosClient.post("/admin/manual-bookings", bookingData);
      console.log("✅ Booking stored:", response.data);
      alert("✅ Checked in successfully!");
    } catch (error) {
      console.error("❌ Error during check-in:", error);

      // 💡 Handle specific validation from backend
      if (error.response && error.response.status === 400) {
        alert(error.response.data.message || 
          "This vehicle is already checked in and cannot check in again until checked out."
        );
      } else {
        alert("⚠️ Error while checking in. Please try again.");
      }
    }
  };

    // Reservation type
    const [reservationType, setReservationType] = useState("Hourly");
    
    // City type
    const [City, setCity] = useState("Lahore");
    
    // Start & End Date
    const [startDate, setStartDate] = useState(() => {
      const d = new Date();
      d.setHours(d.getHours() + 2, 0, 0, 0);
      return d;
    });
    
    const [endDate, setEndDate] = useState(() => {
      const d = new Date();
      d.setHours(d.getHours() + 6, 0, 0, 0);
      return d;
    });
    
    const wrapperRef = useRef(null);
    
   
      
    
    
    // Format for display in main field
    const formatDate = (d) => {
      const options = { day: "2-digit", month: "short" };
      const hours = d.getHours();
      const displayHours = hours % 12 || 12;
      const ampm = hours >= 12 ? "PM" : "AM";
      return `${d.toLocaleDateString("en-US", options)} | ${displayHours} ${ampm}`;
    };
    
    
    
    // 12-hour options
    const hourOptions = Array.from({ length: 24 }, (_, i) => {
      const ampm = i >= 12 ? "PM" : "AM";
      const display = i % 12 || 12;
      return {
        value: `${i.toString().padStart(2, "0")}:00`,
        label: `${display}:00 ${ampm}`,
      };
    });
    
    
      const [period, setPeriod] = useState("daily"); // default
      const [startTime, setStartTime] = useState("");;
      const [vehicle, setVehicle] = useState("");
      const [lisno, setLisno] = useState("");
    
      const formatDatee = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
    
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };
    
      
    
    

    return (
        <>
        <div className="mt-16 text-2xl sm:text-5xl">Book Spot Manually</div>
            {/* Important Note */}
              <div className="mt-8 bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 
                            backdrop-blur-sm relative overflow-hidden max-w-4xl mx-auto">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-green-500 to-blue-500"></div>
                <div className="ml-3">
                  <p className="font-bold text-green-400 mb-2 text-sm flex items-center gap-2">
                    <span>⚠️</span> IMPORTANT NOTE
                  </p>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    Once a booking is created, you have to{" "}
                    <span className="text-yellow-400 font-semibold">complete payment before the start time.</span>{" "}
                    Unpaid bookings will be marked as{" "}
                    <span className="text-red-400 font-semibold">Expired</span>.
                    <br />
                    Reservation time starts from your selected{" "}
                    <span className="text-blue-400 font-semibold">Start Time if not checked in also.</span>. 
                    Fees are <span className="text-red-400 font-semibold">non-refundable</span>.
                  </p>
                </div>
              </div>
        
        <div className="pb-0">
        <form onSubmit={handleCheckIn} className="mt-10" >
          <div className="flex flex-wrap gap-4">
          
        
                {/* Location */}
                <div className="relative w-60 sm:w-72">
                  <div className="relative overflow-visible">
                    <select
                      required
                      type="text"
                      value={City}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder=" "
                      className="rounded-lg peer w-full h-14 bg-[#1A1A25] text-white px-4 pt-6 pb-2 placeholder-transparent border-0 outline-none focus:ring-0 
                      shadow-[inset_0_1px_0_0_#2A2A35,inset_1px_0_0_0_#2A2A35,inset_-1px_0_0_0_#2A2A35] 
                      border-b border-[#2A2A35] 
                      focus:shadow-[inset_0_1px_0_0_#22c55e,inset_1px_0_0_0_#22c55e,inset_-1px_0_0_0_#22c55e] 
                      focus:border-b-transparent transition-all duration-200 ease-out"
                    >
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Multan">Multan</option>
                    </select>
                    <label
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none 
                      transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-500 
                      peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs"
                    >
                      Choose Your Location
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
        
                
        
                {/* Start Date-Time Field */}
        <div className="relative w-80 sm:w-80 cursor-pointer" ref={wrapperRef}>
          <div
            className="rounded-lg w-full h-14 bg-[#1A1A25] text-white px-4 flex items-center justify-between border border-[#2A2A35] shadow-[inset_0_1px_0_0_#2A2A35] hover:shadow-[inset_0_1px_0_0_#22c55e] transition-all"
            onClick={() => setPopupOpen(!popupOpen)}
          >
        
                {/* Labels + Values */}
        <div className="flex items-center justify-between w-full">
          {/* Start Section */}
          <div className="flex flex-col text-xs text-white/60">
            <span>Start Time</span>
            <span className="text-white text-sm mt-1">{formatDate(startDate)}</span>
          </div>
        
          
          
        
          
        </div>
          </div>
        
          
        </div>
                </div>
          
                <div className="flex flex-wrap gap-4">
                {/* Full Name */}
                <div className="relative w-60 mt-4 sm:w-72 pb-10">
                  <div className="relative overflow-visible">
                    <input
                      required
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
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
                      Vehicle Type Eg. Honda Civic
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
             
              {/* Liscense Number */}
                <div className="relative w-60 -mt-10 sm:mt-4 sm:w-72 pb-10">
                  <div className="relative overflow-visible">
                    <input
                      required
                      value={lisno}
                      onChange={(e) => setLisno(e.target.value)}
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
                      Liscense No.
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
                
            {/* Locations */}
           {City === "Lahore" && (
           <div className="mt-4 sm:mt-10 sm:flex space-y-5 sm:space-y-0 gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
           <div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
           <div className="mt-2 hidden sm:block">
           <img src={lhr} alt="Lahore Parking Lot" className=" object-cover w-[130px] h-[100px] rounded-lg shadow-lg" />
           </div>
           <div className="block mt-2">
           <span>Block K Gulberg 2, Lahore, Pakistan</span>
           <div className="flex mt-2 gap-2 items-center">
             <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
             <span>5.0</span>
           </div>
           <div className=" mt-6 sm:mt-2 flex justify-between">
           <div className="flex">
           
           </div>
           <button  type="submit"  className="text-sm sm:text-lg bg-green-500 text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
           </div>
           </div>
           </div>
           <div className="sm:w-[50%] sm:h-[450px] rounded-lg">
             <iframe
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.8816070890307!2d74.34501087140237!3d31.522531516902227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904f9c56f37f3%3A0xead29cd2ebeb14a8!2sParking%20Lot!5e0!3m2!1sen!2s!4v1760611573294!5m2!1sen!2s"
               width="100%"
               className="rounded-lg"
               height="100%"
               style={{ border: 0 }}
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
           </div>
           </div>)}
           
           {City === "Islamabad" && (
           <div className="mt-4 sm:mt-10 space-y-5 sm:space-y-0 sm:flex gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
           <div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
           <div className="hidden sm:block mt-2">
           <img src={isl} alt="Islamabad Parking Lot" className="  w-[130px] h-[100px] rounded-lg shadow-lg" />
           </div>
           <div className="block mt-2">
           <span>I-16 Markaz (East), Islamabad, Pakistan</span>
           <div className="flex mt-2 gap-2 items-center">
             <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
             <span>4.2</span>
           </div>
           <div className="sm:mt-2 mt-6 flex justify-between">
           <div className="flex">
           </div>
           <button  type="submit" className="bg-green-500 sm:text-lg text-sm text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
           </div>
           </div>
           </div>
           <div className="sm:w-[50%] sm:h-[450px] rounded-lg">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.315537404658!2d72.93673972401425!3d33.59711654162809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df97220fa035f9%3A0xd043e9f202126f0e!2sParking%20lot%2C%20I-16%20Markaz%20(East)%20I-16%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1760613550170!5m2!1sen!2s" 
               width="100%"
               className="rounded-lg"
               height="100%"
               style={{ border: 0 }}
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
           </div>
           </div>)}
           
           {City === "Multan" && (
           <div className="mt-10 sm:flex gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
           <div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
           <div className="hidden sm:block mt-2">
           <img src={mlt} alt="Multan Parking Lot" className="  w-[130px] h-[100px] rounded-lg shadow-lg" />
           </div>
           <div className="block mt-2">
           <span>Abdali Rd, Adali Colony, Multan, Pakistan</span>
           <div className="flex mt-2 gap-2 items-center">
             <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
             <span>4.2</span>
           </div>
           <div className="sm:mt-2 mt-6 flex justify-between">
           <div className="flex">
           
           </div>
           <button  type="submit" className="bg-green-500 sm:text-lg text-sm text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
           </div>
           </div>
           </div>
           <div className="sm:w-[50%] sm:h-[450px] rounded-lg">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.5859919029676!2d71.44098447383034!3d30.191818311576167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b33d8416b297d%3A0x1fa4de0ac38b3ae0!2sParking%20lot%2C%20Abdali%20Rd%2C%20Adali%20Colony%2C%20Multan%2C%20Pakistan!5e0!3m2!1sen!2s!4v1760614327901!5m2!1sen!2s" 
               width="100%"
               className="rounded-lg"
               height="100%"
               style={{ border: 0 }}
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
           </div>
           </div>)}
           
           {City === "Karachi" && (
           <div className="mt-10 sm:flex gap-6 mx-auto border border-[#333333] p-4 rounded-lg">
           <div className="mt-6 flex w-50% h-44 gap-4 bg-[#1b1b1b] border border-[#333333] rounded-lg p-2 sm:p-6  ">
           <div className="hidden sm:block mt-2">
           <img src={khi} alt="Karachi Parking Lot" className="  w-[130px] h-[100px] rounded-lg shadow-lg" />
           </div>
           <div className="block mt-2">
           <span>Block 4 Clifton Road, Karachi, Pakistan</span>
           <div className="flex mt-2 gap-2 items-center">
             <i className="fa-solid fa-star" style={{ color: "#edf019" }}></i>
             <span>4.2</span>
           </div>
           <div className="sm:mt-2 mt-6 flex justify-between">
           <div className="flex">
  
           </div>
           <button  type="submit" className="bg-green-500 sm:text-lg text-sm text-white sm:px-6 px-2 py-[4px] sm:py-2 rounded hover:scale-105 transition-transform duration-100">Book Now</button>
           </div>
           </div>
           </div>
           <div className="sm:w-[50%] sm:h-[450px] rounded-lg">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.81564204207!2d67.02634337357931!3d24.801765597607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33d097935fe03%3A0x48bc1ff38ec6ffb2!2sParking%20lot%2C%20Block%204%20Clifton%2C%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1760613963583!5m2!1sen!2s"
               width="100%"
               className="rounded-lg"
               height="100%"
               style={{ border: 0 }}
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
           </div>
           </div>)}
                
        
        </form>
        </div>
        
        </>
    )

}