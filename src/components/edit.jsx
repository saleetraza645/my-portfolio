import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

const VideoEditing = () => {
  const [currency, setCurrency] = useState("USD");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [conversionRate] = useState(275); // PKR to USD rate

  const categories = [
    "All",
    "Basic Video Editing",
    "Advanced Editing",
    "YouTube Packages",
    "Commercial Videos",
    "Social Media Content",
    "Animation & Motion Graphics",
    "Color Grading",
    "Custom Video Solutions"
  ];

  const packages = [
    // Basic Video Editing
    ["Basic", "Basic Video Editing", "Simple cuts, transitions & basic effects", "1-2 days", 20],
    ["Standard", "Basic Video Editing", "Multi-cam editing with audio sync", "2-3 days", 70 ],
    ["Premium", "Basic Video Editing", "Professional editing with effects package", "3-5 days", 150],

    // Advanced Editing
    ["Basic", "Advanced Editing", "Complex timeline editing with effects", "3-5 days", 90],
    ["Standard", "Advanced Editing", "Green screen/chroma key editing", "5-7 days", 170],
    ["Premium", "Advanced Editing", "Cinematic editing with advanced effects", "7-10 days", 275],

    // YouTube Packages
    ["Basic", "YouTube Packages", "Editing for standard YouTube videos", "2-3 days", 80],
    ["Standard", "YouTube Packages", "YouTube videos with thumbnails & captions", "3-5 days", 110],
    ["Premium", "YouTube Packages", "Full YouTube package with branding", "5-7 days", 400],

    // Commercial Videos
    ["Basic", "Commercial Videos", "Product video editing", "3-5 days", 120],
    ["Standard", "Commercial Videos", "Corporate video with branding", "5-7 days", 270],
    ["Premium", "Commercial Videos", "High-end commercial editing", "7-14 days", 450],

    // Social Media Content
    ["Basic", "Social Media Content", "Short-form content editing (TikTok/Reels)", "1-2 days", 20],
    ["Standard", "Social Media Content", "Social media package (5-10 clips)", "2-3 days", 70],
    ["Premium", "Social Media Content", "Full social media content strategy", "5-7 days", 150],

    // Animation & Motion Graphics
    ["Basic", "Animation & Motion Graphics", "Basic text animations", "2-3 days", 80],
    ["Standard", "Animation & Motion Graphics", "Logo animations & lower thirds", "3-5 days", 150],
    ["Premium", "Animation & Motion Graphics", "Complex motion graphics", "7-10 days", 350],

    // Color Grading
    ["Basic", "Color Grading", "Basic color correction", "1-2 days", 25],
    ["Standard", "Color Grading", "Professional color grading", "2-3 days", 55],
    ["Premium", "Color Grading", "Cinematic color grading with LUTs", "3-5 days", 180],

    // Custom Video Solutions
    ["Basic", "Custom Video Solutions", "Tailored editing for small projects", "3-5 days", 200],
    ["Standard", "Custom Video Solutions", "Custom video production package", "7-10 days", 400],
    ["Premium", "Custom Video Solutions", "Enterprise video solutions", "14-21 days", 700]
  ].map((pkg, index) => ({
    id: index + 1,
    tier: pkg[0],
    category: pkg[1],
    description: pkg[2],
    delivery: pkg[3],
    price: pkg[4]
  }));

  // Filter packages by selected category
  const filteredPackages = selectedCategory === "All" 
    ? packages 
    : packages.filter(pkg => pkg.category === selectedCategory);

  // Scroll animation effect
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll(".package-card");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [filteredPackages]);

  const handleContact = (pkg) => {
    const priceInPKR = Math.round(pkg.price * conversionRate);
    const message = `Hi! I'm interested in your ${pkg.tier} ${pkg.category} package.\n\nPackage Details:\n- Description: ${pkg.description}\n- Delivery: ${pkg.delivery}\n- Price: ${currency === "USD" ? `$${pkg.price}` : `${priceInPKR.toLocaleString()} PKR`}\n\nPlease contact me to discuss this video editing service.`;
    const whatsappUrl = `https://wa.me/923243295731?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const formatPrice = (price) => {
    if (currency === "PKR") {
      const pkrPrice = Math.round(price * conversionRate);
      return `${pkrPrice.toLocaleString()} PKR`;
    }
    return `$${price}`;
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-violet-400 font-mono">
          Video Editing Services
        </h1>
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="w-full md:w-auto">
            <label className="text-lime-300 font-mono mr-2">Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-800 text-lime-300 border border-violet-700 rounded-lg px-3 py-2 font-mono w-full md:w-64"
            >
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center w-full md:w-auto">
            <span className="text-lime-300 font-mono mr-2">Currency:</span>
            <select 
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-gray-800 text-lime-300 border border-violet-700 rounded-lg px-3 py-2 font-mono w-full md:w-auto"
            >
              <option value="USD">USD ($)</option>
              <option value="PKR">PKR (Rs)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="package-card opacity-0 translate-y-10 transition-all duration-500 ease-in-out transform hover:scale-105 bg-gray-900 rounded-xl border border-violet-700 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-500/20 p-4 flex flex-col"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-violet-400 font-mono">
                    {pkg.category}
                  </h3>
                  <p className="text-sm text-lime-300 font-mono">{pkg.tier} Plan</p>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-mono font-bold ${
                  pkg.tier === "Basic" ? "bg-blue-900 text-blue-300" :
                  pkg.tier === "Standard" ? "bg-purple-900 text-purple-300" :
                  "bg-amber-900 text-amber-300"
                }`}>
                  {pkg.tier}
                </span>
              </div>
              
              <p className="text-lime-300 text-sm font-mono mb-4 line-clamp-2 flex-grow">
                {pkg.description}
              </p>
              
              <div className="mt-auto">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lime-400 text-xs font-mono">
                    Delivery: {pkg.delivery}
                  </span>
                  <span className="text-violet-400 text-lg font-bold font-mono">
                    {formatPrice(pkg.price)}
                  </span>
                </div>

                <div className="text-xs text-lime-300 mb-3 font-mono italic">
                  {currency === "PKR" 
                    ? "Over 50% discounted rates exclusively for our Pakistani clients"
                    : "Standard, heavily discounted and friendly international pricing"}
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleContact(pkg)}
                    className="animate-fadeIn flex-1 bg-gradient-to-r from-lime-500 to-lime-700 hover:from-lime-400 hover:to-lime-600 text-white font-mono py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-lime-500/30"
                  >
                    Contact on WhatsApp
                    <FaWhatsapp className="inline ml-2" />
                    
                  </button>
                  <button
                    onClick={() => setCurrency(currency === "USD" ? "PKR" : "USD")}
                    className="bg-gradient-to-r from-lime-300 to-lime-500 hover:from-lime-200 hover:to-lime-400 text-gray-900 font-mono py-2 px-3 rounded-lg transition-all duration-300 text-xs font-bold"
                  >
                    {currency === "USD" ? "Show PKR" : "Show USD"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoEditing;