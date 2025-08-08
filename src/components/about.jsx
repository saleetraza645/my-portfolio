import React from "react";
import { useState } from "react";
import RazaImg from "../assets/raza2.jpg"; // Make sure this path is correct

const About = () => {
 const [isGray, setIsGray] = useState(true);

  return (
    <div className="min-h-[20%]: text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-violet-400 drop-shadow-[0_0_10px_#a855f7] mb-10 font-fira animate-fadeSlide">
          About Me
        </h2>

        {/* Layout: Text left - Image right */}
        <div className="flex flex-col md:flex-row items-center gap-10 animate-fadeIn">
          {/* Left: Text */}
          <div className="flex-1 text-base md:text-lg leading-relaxed text-lime-400 font-fira space-y-4 md:space-y-6">
            <p>
              Hello! My name is <span className="text-violet-500 text-2xl font-bold">Saleet Raza</span>. I'm a passionate software developer focused on building fast, user-friendly, and accessible web applications.
            </p>
            <p>
              I also work as a video editor, creating engaging content with tools like Adobe Premiere Pro and CapCut.
            </p>
            <p>
              Recently, I’ve been exploring AI tools to automate workflows and boost productivity — I believe AI is the future of tech.
            </p>
          </div>

          {/* Right: Image */}
          <div className="flex-1 flex justify-center">
           <img
  src={RazaImg}
  alt="Saleet Raza"
  onMouseEnter={() => setIsGray(false)}
  onMouseLeave={() => setIsGray(true)}
  className={`w-full max-w-[15rem] sm:max-w-[17rem] md:max-w-[19rem] lg:max-w-[23rem] xl:max-w-[20rem]
    rounded-2xl border border-violet-700 shadow-lg 
    transition-all duration-300 ease-in-out hover:scale-105 
    ${isGray ? "grayscale" : ""}`}
/>

          
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
