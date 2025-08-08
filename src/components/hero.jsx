import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

 const handleExplore = () => {
    navigate('/services'); // 🔁 yeh route target file/component ka hoga
  };

  return (
    <div className="relative w-full overflow-hidden" style={{ height: "calc(97vh - 89px)" }}>
      {/* Background Video */}
      {/* <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src={videoBg}
        autoPlay
        loop
        muted
      /> */}

      {/* Overlay */}
      {/* <div className="absolute inset-0  z-10"></div> */}

      {/* Content */}
      <div className="relative z-20 flex flex-col items-start sm:items-center justify-center h-full px-4 sm:px-8 text-white text-left sm:text-center">
        {/* Text Section */}
        <div className="pl-2 sm:pl-0">
          <p className="text-lime-400 text-base sm:text-xl md:text-2xl font-fira animate-fadeIn">
            Hi, my name is
          </p>

          <h1 className="text-6xl sm:text-7xl md:text-8xl xl:text-[150px] 2xl:text-[200px] font-extrabold text-violet-400 drop-shadow-[0_0_10px_#a855f7] leading-tight animate-fadeSlide">
            Saleet Raza
          </h1>
        </div>

        {/* Typewriter Line */}
        <p className="mt-4 text-lg sm:text-lg md:text-xl lg:text-2xl text-lime-400 font-fira max-w-[90%] sm:max-w-[700px]">
          <Typewriter
            words={["Hi, I'm Saleet Raza — a software developer focused on building fast, accessible, and user-centered digital products that solve real problems and deliver great experiences."]}
            loop={1}
            cursor
            cursorStyle="_"
            typeSpeed={30}
            deleteSpeed={20}
            delaySpeed={1000}
          />
        </p>

        {/* Button */}
        <button className="mt-6 px-5 py-2 sm:px-8 sm:py-4 
          bg-gradient-to-r from-violet-600 to-purple-800 
          text-white font-semibold text-sm sm:text-lg tracking-wide 
          rounded-full shadow-lg 
          hover:from-lime-400 hover:to-lime-500 
          hover:text-black 
          transition-all duration-300 
          hover:scale-105 hover:shadow-[0_0_20px_rgba(163,230,53,0.6)] 
          border border-violet-700 hover:border-lime-400"
          onClick={handleExplore}
        >
          Explore Now
        </button>
        

        {/* Social Icons */}
        <div className="flex gap-3 sm:gap-6 mt-6">
          <a href="https://www.facebook.com/muhammad.saleet.raza" target="_blank" rel="noopener noreferrer"
            className="text-2xl sm:text-3xl text-lime-400 p-2 sm:p-3 rounded-full border border-violet-600 hover:text-blue-500 hover:border-blue-500 transition-all duration-300 hover:shadow-[0_0_15px_#3b82f6]"
          >
            <FaFacebook />
          </a>
          <a href="https://instagram.com/saleet369/" target="_blank" rel="noopener noreferrer"
            className="text-2xl sm:text-3xl text-lime-400 p-2 sm:p-3 rounded-full border border-violet-600 hover:text-pink-500 hover:border-pink-500 transition-all duration-300 hover:shadow-[0_0_15px_#ec4899]"
          >
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/saleet-raza-160926301/" target="_blank" rel="noopener noreferrer"
            className="text-2xl sm:text-3xl text-lime-400 p-2 sm:p-3 rounded-full border border-violet-600 hover:text-blue-400 hover:border-blue-400 transition-all duration-300 hover:shadow-[0_0_15px_#60a5fa]"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
