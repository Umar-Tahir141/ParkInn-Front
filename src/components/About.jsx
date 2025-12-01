import React from "react";
import '../index.css';
import Hero from "./assets/About-Hero.jpg";
import Hero1 from "./assets/about-Hero1.jpg";
import ourst from "./assets/our-story.jpg"


export default function About() {
  return (
    <>

     <div className="flex sm:flex mt-2  border border-[#262626] sm:h-[600px] h-[850px] object-contain" style={{ backgroundImage: `url(${Hero1})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '100%',  }}>
        <div className="w-full h-full bg-black/60">
        
        <div className=" w-[100%] md:w-[64%] mt-20 h-full flex flex-col justify-center sm:mt-4 pb-6 sm:pb-0">
      <p className='text-3xl text-red-500 pb-2 ml-6 font-medium'>Welcome to,</p>
      <p className='text-2xl text-white font-semibold pb-4 ml-6'>ParkInn</p>  
      <p className="text-white text-opacity-50 text-sm ml-6">"Our Parking Management System is designed to make parking simpler, faster, and more transparent. With our platform, you can  easily
         track your parking details,  check your bills online, Our 
         goal is to bring convenience and efficiency to drivers by offering a secure, user-friendly, and reliable solution that saves both time and effort.
         Whether it’s daily parking or long-term management, we’re here to ensure your parking experience is stress-free."</p>
         <div className="flex mt-6 ml-6 space-x-3">
         <p className="text-white text-6xl font-medium ">25</p>
         <p className="text-white text-sm mt-2">YEARS OF <br/> EXPERIENCE</p>
         </div>

         <div className="sm:flex mt-[50px] space-y-4 sm:space-y-0 sm:gap-4 pl-0 sm:pl-6">
        <div className="flex gap-4 sm-hidden">
        <div className="w-[192px] h-[99px] py-[20px] text-center bg-black/40 border border-[#333333] rounded-lg  ">
            <h2 className='text-white text-lg font-semibold'>1000+</h2>
            <p className='text-white/60 text-sm'>Happy Customers</p>
        </div>

        <div className="w-[192px] h-[99px] py-[20px] text-center bg-black/40 border border-[#333333] rounded-lg  ">
            <h2 className='text-white text-lg font-semibold'>25+</h2>
            <p className='text-white/60 text-sm'>Years of experience</p>
        </div>
        </div>

        <div className="w-[100%] sm:w-[192px] h-[99px] py-[20px] text-center bg-black/40 border border-[#333333] rounded-lg  ">
            <h2 className='text-white text-lg font-semibold'>10+</h2>
            <p className='text-white/60 text-sm'>Cities Served</p>
        </div>

      </div>
     </div>

        
        </div>

      </div>



    
    
    
    <div className="sm:flex sm:space-y-0 space-y-6 items-center justify-center mt-16 max-w-[80%] mx-2 sm:mx-auto">

    <div className="relative sm:mx-6 font-roboto w-[290px] sm:max-w-[310px] h-[390px] rounded-2xl bg-black/80 text-center border border-[#262626] overflow-hidden" /*style={{ backgroundImage: `url(${cardbackground})` }}*/ >
    <div className="absolute bottom-0 left-0 w-full h-[10%] bg-green-500 "></div>
     <div className="flex flex-col items-center mt-2">
     <div className="mt-2 w-28 h-28 flex items-center justify-center rounded-full border-4 border-green-500">
     <i className="fa-solid fa-bullseye text-6xl text-green-500"></i>
     </div>
     <p className=" mt-6 text-4xl text-white font-semibold">Our Mission</p>
     <p className="text-white mt-10 text-opacity-70 text-sm mx-2">"To simplify parking with secure online payments and effortless bill tracking, making parking stress-free for everyone."</p>
     </div>
    </div>

    <div className="relative sm:mx-6 font-roboto w-[290px] sm:max-w-[310px] h-[390px] rounded-2xl bg-black/80 text-center border border-[#262626] overflow-hidden" /*style={{ backgroundImage: `url(${cardbackground})` }}*/ >
    <div className="absolute bottom-0 left-0 w-full h-[10%] bg-green-500 "></div>
     <div className="flex flex-col items-center mt-2">
     <div className="mt-2 w-28 h-28 flex items-center justify-center rounded-full border-4 border-green-500">
     <i className="fa-solid fa-eye text-6xl text-green-500"></i>
     </div>
     <p className=" mt-6 text-4xl text-white font-semibold">Our Vision</p>
     <p className="text-white mt-10 text-opacity-70 text-sm mx-2">"To build a smarter, cashless parking ecosystem that saves time, enhances convenience, and supports sustainable urban mobility."</p>
     </div>
    </div>

    <div className="relative sm:mx-6 font-roboto w-[290px] sm:max-w-[310px] h-[390px] rounded-2xl bg-black/80 border border-[#262626] text-center overflow-hidden" /*style={{ backgroundImage: `url(${cardbackground})` }}*/ >
    <div className="absolute bottom-0 left-0 w-full h-[10%] bg-green-500 "></div>
     <div className="flex flex-col items-center mt-2">
     <div className="mt-2 w-28 h-28 flex items-center justify-center rounded-full border-4 border-green-500">
     <i className="fa-solid fa-chess-knight text-6xl text-green-500"></i>
     </div>
     <p className=" mt-6 text-4xl text-white font-semibold">Strategy</p>
     <p className="text-white mt-10 text-opacity-70 text-sm mx-2">"Leverage technology and user-centric design to create a seamless, efficient, and secure parking experience that meets the evolving needs of urban drivers."</p>
     </div>
    </div>

    </div>
    
    
    
    

    
    

    <div className=" sm:flex max-w-[90%] mx-auto h-[100%] sm:h-[476px] sm:space-y-0 space-y-10 sm:gap-[40px] mt-36 bg-black rounded-lg ">
      <div className='my-auto space-y-[14px] w-full sm:w-[517px]'>
        <h1 className="text-4xl text-white">Our Values</h1>
        <p className='text-sm text-white/50'>We believe in building trust through honesty and integrity in everything we do.
         Our team is driven by passion, collaboration, and a commitment to continuous growth.
         Together, we create meaningful impact for our people, our clients, and our community.</p>
      </div>

      <div className="border-2 border-[#262626] rounded-lg h-[525px] sm:h-auto w-full md:w-[700px] shadow-[0_0_0_10px_#191919] px-4 py-8 sm:overflow-hidden overflow-y-auto scrollbar-hide">

  {/* Row 1 */}
  <div className="flex flex-col md:flex-row gap-2 md:gap-4">
    {/* Card 1 */}
    <div className="flex-1 h-[120px] flex flex-col gap-3 border-b border-[#262626] md:border-b-0 md:border-r md:border-[#262626] p-2">
      <div className="flex items-center gap-2">
        <div className="w-[44px] h-[44px] rounded-full border-2 border-green-500 flex items-center justify-center">
          <i className="fa-solid fa-rocket text-xl text-green-500"></i>
        </div>
        <p className="text-xl text-green-500 font-semibold">Innovation</p>
      </div>
      <p className="text-sm text-white/50">
        We embrace technology to deliver smarter and faster parking solutions.
      </p>
    </div>

    {/* Card 2 */}
    <div className="flex-1 h-[120px] flex flex-col gap-3 p-2">
      <div className="flex items-center gap-2">
        <div className="w-[44px] h-[44px] rounded-full border-2 border-green-500 flex items-center justify-center">
          <i className="fa-solid fa-lock text-xl text-green-500"></i>
        </div>
        <p className="text-xl text-green-500 font-semibold">Transparency</p>
      </div>
      <p className="text-sm text-white/50">
        Clear pricing and real-time updates you can trust.
      </p>
    </div>
  </div>
  <div className="border-b border-[#262626] mb-2 md:my-4"></div>

  {/* Row 2 */}
  <div className="flex flex-col md:flex-row gap-2 md:gap-4">
    {/* Card 3 */}
    <div className="flex-1 h-[120px] flex flex-col gap-3 border-b md:border-b-0 border-[#262626] md:border-r md:border-[#262626] p-2">
      <div className="flex items-center gap-2">
        <div className="w-[44px] h-[44px] rounded-full border-2 border-green-500 flex items-center justify-center">
          <i className="fa-solid fa-handshake text-xl text-green-500"></i>
        </div>
        <p className="text-xl text-green-500 font-semibold">Trust</p>
      </div>
      <p className="text-sm text-white/50">
        Building lasting relationships through honesty and dependability.
      </p>
    </div>

    {/* Card 4 */}
    <div className="flex-1 h-[120px] flex flex-col gap-3 p-2">
      <div className="flex items-center gap-2">
        <div className="w-[44px] h-[44px] rounded-full border-2 border-green-500 flex items-center justify-center">
          <i className="fa-solid fa-earth-americas text-xl text-green-500"></i>
        </div>
        <p className="text-xl text-green-500 font-semibold">Sustainability</p>
      </div>
      <p className="text-sm text-white/50">
        Supporting eco-friendly cities by reducing paper and promoting smart mobility.
      </p>
    </div>
  </div>
  <div className="border-b border-[#262626] mb-2 md:my-4"></div>

  {/* Row 3 */}
  <div className="flex flex-col md:flex-row gap-4">
    {/* Card 5 */}
    <div className="flex-1 h-[120px] flex flex-col gap-3 border-b md:border-b-0 border-[#262626] md:border-r md:border-[#262626] p-2">
      <div className="flex items-center gap-2">
        <div className="w-[44px] h-[44px] rounded-full border-2 border-green-500 flex items-center justify-center">
          <i className="fa-solid fa-phone-flip text-xl text-green-500"></i>
        </div>
        <p className="text-xl text-green-500 font-semibold">Customer Focus</p>
      </div>
      <p className="text-sm text-white/50">
        Putting drivers first with 24/7 support and user-friendly solutions.
      </p>
    </div>

    {/* Card 6 */}
    <div className="flex-1 h-[120px] flex flex-col gap-3 p-2">
      <div className="flex items-center gap-2">
        <div className="w-[44px] h-[44px] rounded-full border-2 border-green-500 flex items-center justify-center">
          <i className="fa-solid fa-graduation-cap text-xl text-green-500"></i>
        </div>
        <p className="text-xl text-green-500 font-semibold">Excellence</p>
      </div>
      <p className="text-sm text-white/50">
        Excellence in every detail — setting the standard for smarter parking.
      </p>
    </div>
  </div>

</div>



      
    </div>

    <div
            className="w-full h-cover sm:h-[300px] bg-cover bg-center mt-14"
            style={{ backgroundImage: `url(${ourst})` }}
              >
                <div className="w-full h-full bg-black/50">
                
                <div className="w-[90%] ml-6 sm:ml-12 sm:w-[80%] pt-2">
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
  )
}
