import React from "react";
import {useNavigate, BrowserRouter as Router, Routes, Route } from "react-router-dom";
import videoBg from "../src/assets/img-bg.jpg";
import About from "./components/about.jsx";
import Hero from "./components/hero.jsx";
import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import Services from "./components/services.jsx";
import WebDev from "./components/web.jsx";
import VideoEditing from "./components/edit.jsx";
import GraphicsDesigning from "./components/graphics.jsx";
import Contact from "./components/contact.jsx";
import Skills from "./components/skills.jsx";



function App() {
  return (
    <div>
      <Router>
        {/* Background Layer (optional - should not wrap Routes usually) */}
        <div
          className="relative w-full overflow-hidden"
          // style={{ height: "calc(97vh - 89px)" }}
        >
          <img
            className="absolute top-0 left-0  w-full h-full object-cover z-0"
            src={videoBg}
          />
          <div className="absolute bg-black/60 backdrop-blur-sm inset-0 z-10"></div>

          {/* Routes should be separate if possible */}
          <div className="relative z-20">
            <Header />

            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/web-development" element={<WebDev />} />
              <Route
                path="/services/video-editing"
                element={<VideoEditing />}
              />
              <Route
                path="/services/graphics-designing"
                element={<GraphicsDesigning />}
              />
              <Route path="/contact" element={<Contact />} />
              <Route path="/skills" element={<Skills />} />
            </Routes>
            <Footer />
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
