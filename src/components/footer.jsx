import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { FaFacebook, FaInstagram, FaLinkedin, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import videoBg from "../assets/img-bg.jpg";

const Footer = () => {
  return (
    <div className="relative mt-20">
      {/* Background Video */}
      <img
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-10"
        src={videoBg}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-lg z-0"></div>

      <footer className="relative z-10 border-t-4 border-blue-900 text-white px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

          {/* Brand Info */}
          <div>
           <Link to={"/"}> <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide text-violet-400 drop-shadow-[0_0_8px_#a855f7] animate-fadeSlide duration-1000">
              Saleet <span className="text-lime-400">Raza</span>
            </h1></Link>
            <p className="text-lime-400 mt-3 text-lg italic font-bold">
              <Typewriter
                words={[" I'm a software developer who builds fast, accessible, and user-first digital products."]}
                loop={1}
                cursor
                cursorStyle="_"
                typeSpeed={30}
                deleteSpeed={20}
                delaySpeed={1000}
              />
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-violet-300 mb-3">Go To</h3>
            <ul className="space-y-2 text-lime-300 text-md">
              <li><Link to="/about" className="hover:text-lg hover:text-white">About</Link></li>
              <li><Link to="/services" className="hover:text-lg hover:text-white">Services</Link></li>
              <li><Link to="/skills" className="hover:text-lg hover:text-white">Skills</Link></li>
              <li><Link to="/contact" className="hover:text-lg hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Connect & Contact */}
          <div>
            <h3 className="text-xl font-semibold text-violet-300 mb-3">Connect To Me</h3>
            <div className="flex justify-center md:justify-start gap-4 text-lime-400 text-2xl mb-4">
              <a href="https://www.facebook.com/muhammad.saleet.raza" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 hover:animate-spin transition"><FaFacebook /></a>
              <a href="https://instagram.com/saleet369" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 hover:animate-spin transition"><FaInstagram /></a>
              <a href="https://www.linkedin.com/in/saleet-raza-160926301/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 hover:animate-spin transition"><FaLinkedin /></a>
            </div>

            {/* Contact Info */}
            <div className="text-lime-300 text-sm space-y-2 mt-4">
              <p className="text-lime-400 hover:text-white flex items-center justify-center md:justify-start gap-2">
                <FaEnvelope className="" /> saleetraza645@gmail.com
              </p>
              <p className="text-lime-400 hover:text-white flex items-center justify-center md:justify-start gap-2">
                <FaPhoneAlt className="" /> +92 324 3295731
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
          &copy; {new Date().getFullYear()} Saleet Raza. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
