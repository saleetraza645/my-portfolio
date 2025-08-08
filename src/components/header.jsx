import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Hero from "./hero.jsx";
import { Link } from "react-router-dom"; // 👈 import Link

const Header = () => {
  const [home, setHome] = useState("About");
  const [services, setServices] = useState("Services");
  const [contact, setContact] = useState("Contact");
  const [skills, setSkills] = useState("Skills");
  const [blogs, setBlogs] = useState("Blogs");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="p-3 ">
      <nav className="px-4 sm:px-6 py-4 rounded-xl shadow-2xl border border-violet-800 bg-gray-950 relative overflow-hidden">
        <div className="flex items-center justify-between">
         <Link to={"/"}> <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide text-violet-400 drop-shadow-[0_0_8px_#a855f7] animate-fadeSlide">
            Saleet <span className="text-lime-400">Raza</span>
          </h1></Link>

          <ul className="animate-fadeSlide hidden md:flex gap-3 lg:gap-5 text-sm sm:text-base lg:text-lg font-medium text-white">
            <li
              className="px-3 py-1 lg:px-4 lg:py-2 rounded-lg hover:text-lime-400 hover:scale-105 transition duration-200"
              onMouseEnter={() => setHome("About Me")}
              onMouseLeave={() => setHome("About")}
            >
              <Link to="/about">{home}</Link>
            </li>
            <li
              className="px-3 py-1 lg:px-4 lg:py-2 rounded-lg hover:text-lime-400 hover:scale-105 transition duration-200"
              onMouseEnter={() => setServices("Our Services")}
              onMouseLeave={() => setServices("Services")}
            >
              <Link to="/services">{services}</Link>
            </li>
             <li
              className="px-3 py-1 lg:px-4 lg:py-2 rounded-lg hover:text-lime-400 hover:scale-105 transition duration-200"
              onMouseEnter={() => setSkills("What I Know")}
              onMouseLeave={() => setSkills("Skills")}
            >
              <Link to="/skills">{skills}</Link>
            </li>
            <li
              className="px-3 py-1 lg:px-4 lg:py-2 rounded-lg hover:text-lime-400 hover:scale-105 transition duration-200"
              onMouseEnter={() => setContact("Get in Touch")}
              onMouseLeave={() => setContact("Contact")}
            >
              <Link to="/contact">{contact}</Link>
            </li>
           
            {/* <li
              className="px-3 py-1 lg:px-4 lg:py-2 rounded-lg hover:text-lime-400 hover:scale-105 transition duration-200"
              onMouseEnter={() => setBlogs("Read My Blogs")}
              onMouseLeave={() => setBlogs("Blogs")}
            >
              {blogs}
            </li> */}
          </ul>

          {/* Mobile Icon */}
          <div
            className="md:hidden text-2xl text-white cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`transition-all duration-500 ease-in-out overflow-hidden md:hidden ${
            menuOpen ? "max-h-96 mt-4" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col items-start gap-2 px-2 text-base font-medium text-white">
            <li
              className="w-full py-2 hover:text-lime-400"
            >
              <Link to="/about">{home}</Link>
            </li>
            <li 
            className="w-full py-2 hover:text-lime-400"
            >
              <Link to={"/services"}>{services}</Link>
              </li>
              <li
             className="w-full py-2 hover:text-lime-400">
                <Link to={"/skills"}>{skills}</Link>
              </li>
            <li
             className="w-full py-2 hover:text-lime-400"
              >
                 <Link to={"/contact"}>{contact}</Link>
                </li>
            
          </ul>
        </div>
      </nav>

      
    </div>
  );
};

export default Header;
