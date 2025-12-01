import React, { useEffect, useRef, useState } from "react";
import '../index.css';
import { useNavigate } from "react-router-dom";
import Hero from "./assets/Home-Hero.jpg";
import Hero1 from "./assets/Home-Hero1.jpg";
import off1 from "./assets/30-off.jpg";
import off2 from "./assets/50-0ff.jpg";
import off3 from "./assets/60-off.jpg";
import user1 from "./assets/user-1.jpeg";
import user2 from "./assets/user-2.png";
import user3 from "./assets/user-3.jpg";
import ourst from "./assets/our-story.jpg"

export default function Home() {

const carouselRef = useRef(null);
  const [index, setIndex] = useState(0);

  const items = [
    {
      img: off1,
      title: "One Day package",
      desc: "30% off every 24 hrs — extra hours charged at 50 Rs/hr.",
      oldPrice: "1200Rs",
      newPrice: "840Rs",
      discount: "30% Off",
    },
    {
      img: off2,
      title: "One Week package",
      desc: "50% off every 7 days — extra hours less than 24 charged at 50 Rs/hr.",
      oldPrice: "8400Rs",
      newPrice: "4200Rs",
      discount: "50% Off",
    },
    {
      img: off3,
      title: "One Month package",
      desc: "60% off every 30 days extra hours less than 24 charged at 50 Rs/hr.",
      oldPrice: "36000Rs",
      newPrice: "14400Rs",
      discount: "60% Off",
    },
  ];

  const total = items.length;
  const goPrev = () => setIndex((i) => Math.max(i - 1, 0));
  const goNext = () => setIndex((i) => Math.min(i + 1, total - 1));

  // track mobile/desktop
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = (e) => setIsMobile(!e.matches);

    // attach
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);

    // initial
    setIsMobile(!mq.matches);

    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);

  // reset index when switching to desktop so transform isn't shifting the row
  useEffect(() => {
    if (!isMobile) setIndex(0);
  }, [isMobile]);

  const [testIndex, setTestIndex] = useState(0);
const testCarouselRef = useRef(null);

const testItems = [
  {
    img: user1,
    title: "Exceptional Service!",
    desc:
      "I’ve been using this parking system for a while now, and I’m truly impressed. Booking is quick, the rates are clear, and the discounts make long-term parking very affordable.",
    name: "Usama Malik",
    location: "Jehlum, Pakistan",
  },
  {
    img: user2,
    title: "Efficient and Reliable",
    desc:
      "The parking process is smooth and hassle-free from start to finish. I can always count on finding a spot quickly, and the system runs without delays.",
    name: "Zara Usman",
    location: "Karachi, Pakistan",
  },
  {
    img: user3,
    title: "Affordable and Convenient",
    desc:
      "The pricing is fair, and the discount packages make long-term parking a great deal. I love how easy it is to manage everything without hidden charges.",
    name: "Uzair Ahmed",
    location: "Lahore, Pakistan",
  },
];

const totalTest = testItems.length;
const goPrevTest = () => setTestIndex((i) => Math.max(i - 1, 0));
const goNextTest = () => setTestIndex((i) => Math.min(i + 1, totalTest - 1));

const faqItems = [
    {
      question: "How do I book a parking spot?",
      answer:
        "You can easily book a parking spot through our website or mobile app. Simply select your location, choose your parking duration, and confirm your booking. Bookings are only available for the packages mentioned; you don't need booking to park your vehicle for less than a day then you can just drive in and park.",
    },
    {
      question: "Do I need to pay in advance?",
      answer:
        "Yes, you can pay the booking fee in advance through our secure online payment system. We accept various payment methods including credit/debit cards and mobile wallets or you can pay cash by showing your booking receipt but the booking will be cancelled if payment is not received within 24-hours.",
    },
    {
      question: "Can I extend my parking time?",
      answer:
        "Yes, you can extend your parking time through our website or mobile app. Simply select your current booking and choose the new duration but you can only extend it to the durations mentioned in our packages the extra hours will be charged at the hourly rate. Additional charges may apply.",
    },
  ];

  const [faqIndex, setFaqIndex] = useState(0);
  const totalFaqs = faqItems.length;
  const faqCarouselRef = useRef(null);

  const goPrevFaq = () => setFaqIndex((i) => Math.max(i - 1, 0));
  const goNextFaq = () => setFaqIndex((i) => Math.min(i + 1, totalFaqs - 1));

  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate("/dashboard/bookings");
  };




  return (
    <>

     <div className="border  border-[#262626]  h-[690px] object-cover sm:h-[578px] relative top-2 sm:top-0 mx-auto sm:mx-0  w-[100%] md:w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${Hero1})` }}>
      <div className="w-full h-full bg-black/50">
      
      <div className="w-[95%%] mx-2 relative top-[150px] sm:top-14 sm:w-[50%] h-[478px] flex flex-col justify-center sm:ml-10 sm:pr-6">
        <h1 className='text-4xl text-white font-bold'>Welcome to ParkInn</h1>
        <p className='text-sm text-white/60  mt-4 '>Your ultimate solution for hassle-free parking management. Discover the convenience of tracking your parking bills and managing your parking needs with ease.</p>
      
      <div className="flex mt-[50px] gap-[16px]">
        <button className="text-white text-sm px-[20px] py-[14px] border border-[#262626] rounded-lg hover:cursor-pointer transform transition-transform duration-100 ease-in-out hover:scale-105 bg-black/40 ">Learn More</button>
        <button className="text-white text-sm px-[20px] py-[14px] bg-green-500 rounded-lg hover:cursor-pointer transform transition-transform duration-100 ease-in-out hover:scale-105 ">Track Bill</button>
      </div>

      <div className="sm:flex mt-[50px] space-y-4 sm:space-y-0 sm:gap-4">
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



    


       <div className=" w-[99%] sm:w-[98%] space-y-[20px] sm:space-y-0 sm:space-x-[20px] mt-24 sm:mt-[10px] sm:flex sm:items-center sm:justify-center mx-auto h-[full] sm:h-[180px] border border-[#333333] shadow-[0_0_0_6px_#191919] py-[10px] px-[10px] font-roboto">
        
        <div className="flex space-x-[20px] ">
        <div className="w-[290px] h-[160px] bg-#262626 border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[20px] sm:py-[30px] px-[16px] ">
        <div className="relative w-[60px] h-[60px] flex items-center justify-center">
  <div
    className="absolute inset-0 rounded-full p-[2px]"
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
    <i className="fa-solid fa-house-signal text-2xl text-green-500"></i>
  </div>
</div>

            <p className="mt-[16px] text-sm text-center">Smart Parking Guidance</p>
    

        </div>


        <div className="w-[290px] h-[160px] bg-#262626 border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[20px] sm:py-[30px] px-[16px] ">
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
    <i className="fa-solid fa-credit-card text-2xl text-green-500"></i>
  </div>
</div>

<span className="text-sm mt-[16px] text-center">Cashless Payments</span>
            
</div>
</div>

<div className="flex space-x-[20px] ">
<div className="w-[290px] h-[160px] bg-#262626 border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[20px] sm:py-[30px] px-[16px] ">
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
    <i className="fa-solid fa-money-bills text-2xl text-green-500"></i>
  </div>
</div>
<span className="text-sm mt-[16px] text-center">Bill Tracking & History</span>
            
</div>

<div className="w-[290px] h-[160px] bg-#262626 border border-[#333333] flex flex-col items-center justify-center rounded-lg py-[20px] sm:py-[30px] px-[16px] ">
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
    <i className="fa-solid fa-user-tie text-2xl text-green-500"></i>
  </div>
</div>

<span className="text-sm mt-[16px] text-center">24/7 Customer Support</span>
            
</div>
</div>



       </div>


  <div className="mt-16 w-[90%] mx-auto font-roboto"> 
    <p className="text-5xl font-medium mb-10">Our Pricing</p>
    <p className="inline text-lg bg-#1A1A1A border-2 border-[#262626] rounded-full px-4 py-2">Standard Plan</p>
    
    <div className="sm:w-[70%] w-[100%] sm:h-[300px] h-full mt-8 bg-#1A1A1A border-2 border-[#262626] rounded-xl px-8 sm:px-12">
      <div className="flex items-center gap-3 mt-12">
  <span className="w-2 h-2 rounded-full bg-green-500"></span>
  <p className="text-xl text-white">Standard Plan</p>
</div>
<p className="mt-4 text-white/60 text-sm">If you Plan to park your vehicle with us for less then a day then we will charge you by the hour.</p>

<div className="flex mt-6 sm:mt-14 gap-2 sm:gap-4 mb-12 sm:mb-0">
  <p className="text-6xl sm:text-8xl font-medium">50Rs</p>
  <p className="mt-8 sm:mt-12 text-lg sm:text-2xl text-white/60">/ Hour</p>

</div>
      
</div>


  </div>

  <div className="mt-8 w-[90%] mx-auto font-roboto space-y-10 border-b border-[#333333] pb-10">
    <div className="sm:w-[50%] w-[100%] mx-auto sm:mx-0">
    <p className="inline text-lg bg-#1A1A1A border-2 border-[#262626] rounded-full px-4 py-2">Our Packages</p>
    <p className="text-sm text-white/60 mt-4 ml-4">Choose the Plan That Fits You Best, Save More with Weekly & Monthly Parking</p>
    </div>

    <div className="w-full">
      {/* Carousel container */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-in-out sm:gap-2"
          style={isMobile ? { transform: `translateX(-${index * 100}%)` } : {}}
        >
          {items.map((it, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-full md:w-1/3 flex justify-center"
            >
              <div className="w-[310px] sm:w-[370px] h-[490px] bg-[#141414] border border-[#333333] rounded-xl py-8 px-8">
                <img
                  src={it.img}
                  alt={it.title}
                  className="w-[300px] h-[220px] mb-4 rounded-lg"
                />
                <div className="mt-6">
                  <p className="text-lg">{it.title}</p>
                  <p className="text-sm text-white/60 mt-4">{it.desc}</p>
                  <div className="mt-4">
                    <p className="text-xs text-white/60">Price</p>
                    <div className="flex items-baseline">
                      <span className="text-lg text-white/40 line-through">
                        {it.oldPrice}
                      </span>
                      <span className="text-white text-lg font-semibold ml-4">
                        {it.newPrice}
                      </span>
                      <span className="text-xs ml-2 text-green-500">
                        {it.discount}
                      </span>
                    </div>
                  </div>
                </div>
                <button onClick={handleBookNow} className="mt-4 bg-green-500 text-white py-2 px-4 rounded font-semibold hover:scale-105 transition-transform duration-100">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Buttons & Indicator */}
      <div className="flex justify-center items-center gap-4 mt-4 md:hidden">
        <button
          onClick={goPrev}
          className="bg-black/50 text-5xl text-white p-2 rounded-full disabled:opacity-40"
          disabled={index === 0}
          aria-label="Previous"
        >
          ‹
        </button>

        <span className="text-white/60 text-sm mt-2">
          {index + 1} of {total}
        </span>

        <button
          onClick={goNext}
          className="bg-black/50 text-5xl text-white p-2 rounded-full disabled:opacity-40"
          disabled={index === total - 1}
          aria-label="Next"
        >
          ›
        </button>
      </div>
    </div>

    </div>
    

    <div className='mt-16 w-[90%] mx-auto font-roboto border-b border-[#333333] pb-10'>
      <p className='text-5xl font-medium'>What our Clients Say?</p>
      <p className="text-sm mt-4 text-white/60">Read the Success Stories and heartfelt testimonials from our valued clients. </p>

      <div className="w-full">
  {/* Carousel wrapper */}
  <div className="relative w-full overflow-hidden sm:overflow-visible">
    <div
      ref={testCarouselRef}
      className="flex transition-transform duration-500 ease-in-out sm:transform-none sm:gap-4 mt-10"
      style={{ transform: `translateX(-${testIndex * 100}%)` }}
    >
      {testItems.map((t, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-full sm:w-auto flex justify-center"
        >
          <div className="w-[310px] sm:w-[370px] sm:h-[360px] bg-[#141414] border border-[#333333] rounded-xl py-14 px-8">
            <div className="flex gap-4">
              {[...Array(5)].map((_, idx) => (
                <i key={idx} className="fa-solid fa-star" style={{ color: "#f9f115" }}></i>
              ))}
            </div>
            <p className="text-lg mt-10">{t.title}</p>
            <p className="text-sm mt-4">{t.desc}</p>

            <div className="flex gap-4 mt-10">
              <img
                src={t.img}
                alt="User"
                className="w-10 h-10 object-cover rounded-full"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-white/60">{t.location}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Buttons & indicator - mobile only */}
  <div className="flex justify-center items-center text-5xl gap-4 mt-4 sm:hidden">
    <button
      onClick={goPrevTest}
      className="bg-black/50 text-white p-2 rounded-full disabled:opacity-40"
      disabled={testIndex === 0}
    >
      ‹
    </button>

    <span className="text-white/60 mt-2 text-sm">
      {testIndex + 1} of {totalTest}
    </span>

    <button
      onClick={goNextTest}
      className="bg-black/50 text-5xl text-white p-2 rounded-full disabled:opacity-40"
      disabled={testIndex === totalTest - 1}
    >
      ›
    </button>
  </div>
</div>

      </div>

      <div className='mt-16 w-[90%] mx-auto font-roboto border-b border-[#333333] pb-10'>
      <p className='text-5xl font-medium'>Frequently Asked Questions</p>
      <p className="text-sm mt-4 text-white/60">Find answers to common questions about our parking services, pricing, and policies.</p>

       <div className="w-full mt-8">
      {/* Carousel container (mobile sliding) */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={faqCarouselRef}
          className="flex transition-transform duration-500 ease-in-out md:transform-none"
          style={{ transform: `translateX(-${faqIndex * 100}%)` }}
        >
          {faqItems.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-full md:w-1/3 flex justify-center md:justify-start"
            >
              <div className="w-[370px] h-[300px] bg-[#1A1A1A] border border-[#333333] rounded-xl flex flex-col justify-center px-8 mx-auto md:mx-0">
                <p className="text-lg">{item.question}</p>
                <p className="text-sm mt-4 text-white/60">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows + Indicator (mobile only, bottom) */}
      <div className="flex justify-center items-center gap-4 mt-4 md:hidden">
        <button
          onClick={goPrevFaq}
          className="bg-black/50 text-white p-2 rounded-full disabled:opacity-40 text-5xl"
          disabled={faqIndex === 0}
          aria-label="Previous"
        >
          ‹
        </button>

        <span className="text-white/60 mt-2 text-sm">
          {faqIndex + 1} of {totalFaqs}
        </span>

        <button
          onClick={goNextFaq}
          className="bg-black/50 text-white p-2 rounded-full disabled:opacity-40 text-5xl"
          disabled={faqIndex === totalFaqs - 1}
          aria-label="Next"
        >
          ›
        </button>
      </div>
    </div>

      </div>

      
          <div
        className="w-full h-cover sm:h-[300px] bg-cover bg-center"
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