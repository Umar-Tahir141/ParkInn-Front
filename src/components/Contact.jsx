import React, {useState} from 'react';
import '../index.css';
import axiosClient from "./axiosClient";
import ourst from "./assets/our-story.jpg"
import office1 from "./assets/office-1.jpg";
import office2 from "./assets/office-2.jpg";
import office3 from "./assets/office-3.jpg";
import office4 from "./assets/office-4.jpg";
import office5 from "./assets/office-5.jpg";
import office6 from "./assets/office-6.jpg";



export default function Contact() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    inquiry_type: "",
    source: "",
    message: ""
  });

   const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/contact", formData);
      alert("Message sent successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to send message!");
    }
  };

  return (
    <>
    <div className="contact relative top-32 font-roboto w-[100%]">
       <div className="w-[85%] mx-auto ">
        <h1 className="text-4xl ">Get in Touch with ParkInn</h1>
        <h1 className="text-sm text-white/60 mt-4">Welcome to Parkinn's Contact Us page. We are here to assist you with any inquiries, requests or feedback you may have regarding the parking. We are just a message away. Reach out to us </h1>


       </div>

       <div className="relative top-[100px] w-full sm:w-[98%] mx-auto border-y border-[#333333] shadow-[0_0_0_6px_#191919] py-[10px] px-[10px] font-roboto">

  {/* FLEX CONTAINER FOR ALL CARDS */}
  <div className="flex flex-wrap justify-center gap-[10px]">

    {/* CARD 1 */}
    <div className="w-[48%] sm:w-[24%] h-[160px] bg-black border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[30px] px-[16px]">
      <div className="relative w-[60px] h-[60px] flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            background: `
              conic-gradient(
                from 39deg,
                transparent 0deg,
                transparent 20deg,
                #22c55e 20deg,
                #22c55e 160deg,
                transparent 160deg,
                transparent 200deg,
                #22c55e 200deg,
                #22c55e 340deg,
                transparent 340deg,
                transparent 360deg
              )
            `,
          }}
        ></div>
        <div className="relative z-10 w-[54px] h-[54px] rounded-full bg-black flex items-center justify-center">
          <i className="fa-solid fa-envelope text-2xl text-green-500"></i>
        </div>
      </div>
      <span className="mt-[16px] text-sm text-center">parkinn@gmail.com</span>
    </div>

    {/* CARD 2 */}
    <div className="w-[48%] sm:w-[24%] h-[160px] bg-black border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[30px] px-[16px]">
      <div className="relative w-[60px] h-[60px] flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            background: `
              conic-gradient(
                from 39deg,
                transparent 0deg,
                transparent 20deg,
                #22c55e 20deg,
                #22c55e 160deg,
                transparent 160deg,
                transparent 200deg,
                #22c55e 200deg,
                #22c55e 340deg,
                transparent 340deg,
                transparent 360deg
              )
            `,
          }}
        ></div>
        <div className="relative z-10 w-[54px] h-[54px] rounded-full bg-black flex items-center justify-center">
          <i className="fa-solid fa-phone text-2xl text-green-500"></i>
        </div>
      </div>
      <span className="text-sm mt-[16px] text-center">+92(303)4200040</span>
    </div>

    {/* CARD 3 */}
    <div className="w-[48%] sm:w-[24%] h-[160px] bg-black border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[20px] sm:py-[30px] px-[16px]">
      <div className="relative w-[60px] h-[60px] flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            background: `
              conic-gradient(
                from 39deg,
                transparent 0deg,
                transparent 20deg,
                #22c55e 20deg,
                #22c55e 160deg,
                transparent 160deg,
                transparent 200deg,
                #22c55e 200deg,
                #22c55e 340deg,
                transparent 340deg,
                transparent 360deg
              )
            `,
          }}
        ></div>
        <div className="relative z-10 w-[54px] h-[54px] rounded-full bg-black flex items-center justify-center">
          <i className="fa-solid fa-location-dot text-2xl text-green-500"></i>
        </div>
      </div>
      <span className="text-sm mt-[16px] text-center">Main Headquarters</span>
    </div>

    {/* CARD 4 */}
    <div className="w-[48%] sm:w-[24%] h-[160px] bg-black border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[20px] sm:py[30px] px-[16px]">
      <div className="relative w-[60px] h-[60px] flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            background: `
              conic-gradient(
                from 39deg,
                transparent 0deg,
                transparent 20deg,
                #22c55e 20deg,
                #22c55e 160deg,
                transparent 160deg,
                transparent 200deg,
                #22c55e 200deg,
                #22c55e 340deg,
                transparent 340deg,
                transparent 360deg
              )
            `,
          }}
        ></div>
        <div className="relative z-10 w-[54px] h-[54px] rounded-full bg-black flex items-center justify-center">
          <i className="fa-brands fa-discord text-2xl text-green-500"></i>
        </div>
      </div>
      <div className="mt-[16px] space-x-0 sm:space-x-2">
      <p className="text-sm mt-[16px] text-center inline">Insta </p>
      <p className="text-sm mt-[16px] text-center inline">Facebook</p>
      <p className="text-sm text-center block sm:inline"> LinkedIn</p>
      </div>
      
    </div>

  </div>
</div>

    </div>

    <div className="mt-[300px] w-[85%] mx-auto font-roboto">
        <span className="text-4xl text-white font-medium">Let's Connect</span>
        <p className="text-sm text-white/60 mt-4">We're excited to connect with you and learn more about your Parking Goals. Use the form below to get in touch with ParkInn. Whether you're a prospeective client partner or simply curious about our services. We're here to answer your questions and provide the assistance you need</p>
    </div>

    <form onSubmit={handleSubmit} className="mt-[60px] border w-[90%] sm:w-[85%] border-[#333333] h-full mx-auto font-roboto py-[20px] sm:py-[80px] flex flex-col items-center rounded-lg">
        <div className="sm:flex h-[90px] space-y-[20px] sm:space-y-0 sm:space-x-[30px]">
            <div className="flex flex-col space-y-[10px] sm:space-y-[14px]">
    <label className="text-white mb-1 sm:ml-0">First name</label>
    <input
      type="text"
      className="mx-auto sm:mx-0 min-w-[240px] sm:w-[280px] h-[40px] border border-[#333333] bg-[#1A1A1A] text-white rounded px-3"
      placeholder="Enter your first name"
      required
      name="first_name"
      onChange={handleChange} 
    />
  </div>

  <div className="flex flex-col space-y-[10px] sm:space-y-[14px]">
    <label className="text-white mb-1 sm:ml-0">Last name</label>
    <input
      type="text"
      className="mx-auto sm:mx-0 w-[240px] sm:w-[280px] h-[40px] border border-[#333333] bg-[#1A1A1A] text-white rounded px-3"
      placeholder="Enter your Last name"
      required
      name="last_name"
      onChange={handleChange} 
    />
  </div>

  <div className="flex flex-col space-y-[10px] sm:space-y-[14px]">
    <label className="text-white mb-1 sm:ml-0">E-mail</label>
    <input
      type="text"
      className="mx-auto sm:mx-0 w-[240px] sm:w-[280px] h-[40px] border border-[#333333] bg-[#1A1A1A] text-white rounded px-3"
      placeholder="Enter your E-mail"
      required
      name="email"
      onChange={handleChange} 
    />
  </div>


        </div>

   <div className="sm:flex h-[90px] space-y-[20px] sm:space-y-0 sm:space-x-[30px] mt-[200px] sm:mt-[40px]">
    
    <div className="flex flex-col space-y-[10px] sm:space-y-[14px]">
    <label className="text-white sm:ml-0 mb-1">Phone</label>
    <input
      type="text"
      className="mx-auto sm:mx-0 w-[240px]  sm:w-[280px] h-[40px] border border-[#333333] bg-[#1A1A1A] text-white rounded px-3"
      placeholder="Enter your Phone Number"
      required
      name="phone"
      onChange={handleChange} 
    />
  </div>
    
    <div className="flex flex-col space-y-[10px] sm:space-y-[14px]">
        <label className="text-white mb-1 block sm:ml-0">Inquiry Type</label>
  <select defaultValue="" name="inquiry_type" onChange={handleChange}  className="w-[240px] mx-auto sm:mx-0 sm:w-[280px] h-[40px] text-white/60 bg-[#1A1A1A] border border-[#333333] rounded px-3">
    <option  value="" disabled  hidden>
    Select Inquiry Type
    </option>
    <option value="Booking">Parking Space Booking</option>
    <option value="Payment">Payment or Billing Issue</option>
    <option value="chicago">Access or Entry Problem</option>
    <option value="feedback">General Feedback / Other</option>

  </select>
    </div>

    <div className="flex flex-col space-y-[10px] sm:space-y-[14px]">
        <label className="text-white mb-1 block sm:ml-0">How did you hear about us</label>
  <select defaultValue="" name="source" onChange={handleChange}  className="mx-auto sm:mx-0 w-[240px] sm:w-[280px] h-[40px] text-white/60 bg-[#1A1A1A] border border-[#333333] rounded px-3">
    <option  value="" disabled hidden>
    Select
    </option>
    <option value="social">Social Media</option>
  <option value="friend">Friend or Family</option>
  <option value="search">Search Engine (Google, Bing, etc.)</option>
  <option value="ads">Online Ads / Promotions</option>
  </select>
    </div>
    </div>

    <div className="flex">
    <div className="flex flex-col w-full space-y-[14px] mt-[230px] sm:mt-[40px]">
        <label className="text-white mb-1">Message</label>
    <textarea
    required
  className="w-[250px] sm:w-[900px] h-[122px] text-white bg-[#1A1A1A] border border-[#333333] rounded px-3 py-2 resize-none placeholder:text-white/60"
  placeholder="Your message"
  name="message"
  onChange={handleChange} 
></textarea>
</div>



</div>

<div className="sm:flex px-[20px] sm:px-[87px] w-full space-y-6 sm:space-y-0 sm:justify-between mt-[50px]">
    
    <label className="flex items-center gap-2 text-sm text-white">
  <input
    type="checkbox"
    className="w-4 h-4 accent-green-500 bg-[#1A1A1A] border border-[#333333] rounded"
    required
  />
  <span className="mt-4 sm:mt-0">
    I agree with the <span className="text-green-500">terms of use</span> and <span className="text-green-500">privacy policy</span>
  </span>
</label>

<button type="submit" className="w-[240px] mx-auto sm:mx-0 sm:w-[191px] h-[52px] bg-green-500 px-[34px] py-[14px] rounded-xl hover:cursor-pointer transform transition-transform duration-100 ease-in-out hover:scale-105">Send Message</button>



</div>

    </form>

<div className="mt-[100px] w-[85%] mx-auto font-roboto ">
        <span className="text-4xl text-white font-medium">Discover our Office Locations</span>
        <p className="mt-4 text-sm text-white/60">ParkInn is here to serve you across multiple locations. Whether you're looking to meet out team or simply drop by to chat. We have offices convinently located to serve your needs.</p>

</div>

<div className="sm:flex mt-[60px] mx-auto w-[85%] gap-[20px] space-y-[20px] sm:space-y-0 font-roboto">
    <div className="sm:h-[372px] w-[98%] sm:w-[50%] border border-[#333333] px-[10px] py-[20px] sm:px-[40px] sm:py-[40px] rounded-lg">
        <p className="text-xs text-white">Main Headquarters</p>
        <p className="mt-4 text-xl sm:text-2xl text-white">DHA Phase 6, Z-Block , Lahore Pakistan</p>
        <p className="mt-4 text-sm text-white/60">Our main headquarters serve as the heart of ParkInn. Located in the bustling city center, this is where our core team of experts operates, driving the excellence and innovation that define us.</p>

        <div className="sm:flex sm:gap-4 mt-8 space-y-4 sm:space-y-0">
            <div className="flex gap-2 px-4 py-2 border border-[#333333] rounded-full">
            <i className="fa-solid fa-envelope text-xs text-green-500"></i>
            <span className="text-xs text-white  ">parkinn@gmail.com</span>
            </div>

            <div className="flex gap-2 sm:gap-4">
            <div className="flex gap-2 px-4 py-2 border border-[#333333] rounded-full">
            <i className="fa-solid fa-phone text-green-500 text-xs"></i>
            <span className="text-xs text-white  ">+923034200040</span>
            </div>

            <div className="flex gap-2 px-4 py-2 border border-[#333333] rounded-full">
            <i className="fa-solid fa-location-dot text-xs text-green-500"></i>
            <span className="text-xs text-white  ">Lahore</span>
            </div>
            </div>

        </div>

        <button className="w-full rounded-full h-[46px] bg-green-500 mt-[35px] hover:cursor-pointer transform transition-transform duration-100 ease-in-out hover:scale-105">Get Direction</button>

    </div>

    <div className="sm:h-[372px] w-[98%] sm:w-[50%] border border-[#333333] rounded-lg px-[10px] py-[20px] sm:px-[40px] sm:py-[40px]">
        <p className="text-xs text-white">Regional Office</p>
        <p className="mt-4 text-xl sm:text-2xl text-white">Sadar Bazar , Karachi Pakistan</p>
        <p className="mt-4 text-sm text-white/60">ParkInn's presence extends to multiple regions, each with its own dynamic parking solutions tailored to local needs. Discover our regional offices, tailored with local expertise and a commitment to excellence.</p>

        <div className="sm:flex space-y-4 sm:space-y-0 sm:gap-4 mt-8 ">
            <div className="flex gap-2 px-4 py-2 border border-[#333333] rounded-full">
            <i className="fa-solid fa-envelope text-xs text-green-500"></i>
            <span className="text-xs text-white  ">parkinn@gmail.com</span>
            </div>
            
            <div className="flex gap-2 sm:gap-4">
            <div className="flex gap-2 px-4 py-2 border border-[#333333] rounded-full">
            <i className="fa-solid fa-phone text-green-500 text-xs"></i>
            <span className="text-xs text-white  ">+923034200040</span>
            </div>

            <div className="flex gap-2 px-4 py-2 border border-[#333333] rounded-full">
            <i className="fa-solid fa-location-dot text-xs text-green-500"></i>
            <span className="text-xs text-white  ">Karachi</span>
            </div>
            </div>


        </div>

        <button className="w-full rounded-full h-[46px] bg-green-500 mt-[35px] hover:cursor-pointer transform transition-transform duration-100 ease-in-out hover:scale-105">Get Direction</button>

    </div>


</div>

<div className="w-[95%] sm:w-[85%] mx-auto bg-[#141414] mt-[100px] space-y-[20px] font-roboto border border-[#333333] rounded-lg py-[30px] px-[20px] sm:py-[60px] sm:px-[60px]">
  <div className="gap-[10px] w-full sm:gap-[20px] flex">
    <img src={office1} alt="Office 1" className="w-1/2 h-auto sm:object-cover sm:w-[470px] sm:h-[190px] rounded-lg" />
    <img src={office2} alt="Office 1" className="w-1/2 h-auto sm:object-cover sm:w-[470px] sm:h-[190px] rounded-lg" />
  </div>

  <div className="gap-[10px] w-full sm:gap-[20px] flex">
    <img src={office3} alt="Office 1" className="w-1/2 h-auto object-cover sm:w-[470px] sm:h-[190px] rounded-lg" />
    <div className="flex gap-[10px] sm:gap-[20px] w-[50%] sm:w-[470px]">
      <img src={office4} alt="Office 1" className="w-1/2 h-auto object-cover sm:w-[225px] sm:h-[190px] rounded-lg" />
      <img src={office5} alt="Office 1" className="w-1/2 h-auto object-cover sm:w-[225px] sm:h-[190px] rounded-lg" />
    </div>
  </div>

  <div className="space-y-[20px] sm:space-y-0 sm:gap-[20px] sm:flex">
    <div className="flex flex-col justify-center sm:w-[470px]">
      <h1 className='text-3xl font-medium text-white'>Explore ParkInn's World</h1>
      <p className='text-sm text-white/60 mt-2'>Step into world of ParkInn where professionalism meets warmth, and expertise meets passion. Our gallery offers a glimpse into our team and workspaces inviting you to get to know us better </p>

    </div>

    <img src={office6} alt="Office 1" className="w-[100%] object-cover h-auto sm:w-[470px] sm:h-[190px] rounded-lg" />

  </div>  

</div>

<div className="mt-[100px] items-center justify-center flex border-y-2 border-[#262626]">
          <div
        className="w-full h-cover sm:h-[300px] bg-cover bg-center"
        style={{ backgroundImage: `url(${ourst})` }}
          >
            <div className="w-[90%] ml-6 sm:ml-12 sm:w-[70%]">
            <h1 className='text-4xl font-bold text-white mt-20'>Our Story</h1>
            <p className="text-lg text-white/50 mt-4">
            Our journey began with a simple goal: to eliminate the daily hassle of parking payments. 
            We noticed how time-consuming and stressful parking could be, so we built a smarter, 
            cashless solution that makes paying bills and tracking them effortless. Our platform 
            ensures transparency, ease, and trust—giving drivers more control over their time.
          </p>
          </div>
      
          </div>
          
      
          </div>

   

    
    
    
   </> 
  );
}
