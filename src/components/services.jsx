import React from "react";
import { FaCode, FaVideo, FaLaptop } from "react-icons/fa";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      icon: <FaCode />,
      link: "/services/web-development",
      Int: "Experience powerful, responsive, and user-friendly websites crafted with the latest tech stack. Click to discover web development packages designed to elevate your online presence and brand identity."
    },
    {
      title: "Video Editing",
      icon: <FaVideo />,
      link: "/services/video-editing",
      Int: "Transform ordinary footage into engaging, cinematic stories. From reels to promos, explore professional video editing services that bring your content to life with precision, style, and emotional impact."
    },
    {
      title: "Graphics Designing",
      icon: <FaLaptop/>,
      link: "/services/graphics-designing",
      Int: "Step into the future with modern design tools and automation. Discover how smart systems can streamline your workflow, generate visuals, and supercharge your creativity in practical and stunning ways."
    },
  ];

  return (
    <div className="text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-violet-400 mb-14 text-center">
          My Services
        </h2>
        <div className="animate-fadeSlide grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <Link
              to={service.link}
              key={index}
              className="bg-black/40 border border-violet-700 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 backdrop-blur-lg shadow-lg"
            >
              <div className="text-4xl text-lime-400 mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-violet-300 mb-3">
                {service.title}
              </h3>
              <p className="text-lime-200 text-md leading-relaxed">
                {service.Int}
                 {/* <Typewriter
                  words={[service.Int]}
                  loop={1}  
                    cursor
                    cursorStyle="_"
                    typeSpeed={20}
                    deleteSpeed={20}
                    delaySpeed={1000}
                /> */}
              </p>
              <button className="shadow-2xl hover:shadow-lime-400  bg-lime-400 block font-extrabold  text-black min-w-full mt-9 rounded-2xl p-3 hover:bg-transparent hover:text-lime-400 hover:border-2 border-lime-500 transition duration-100 hover:text-md">View packages</button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
