import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

const WebDev = () => {
  const [currency, setCurrency] = useState("USD");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [conversionRate] = useState(275); // PKR to USD rate

  const categories = [
    "All",
    "Frontend",
    "Backend",
    "Full Stack",
    "E-Commerce",
    "Web App",
    "UI/UX Design for Websites",
    "Landing Page Design",
    "Custom Web Solutions"
  ];

  const packages = [
    // Frontend
    ["Basic", "Frontend", "Responsive 2-3-page static responsive website with modern design", "2-4 days", 40],
    ["Standard", "Frontend", "7-page interactive site with animations and effects", "7-10 days", 90],
    ["Premium", "Frontend", "Advanced SPA with custom animations and transitions with 3 extra required features", "8-10 days", 130],

    // Backend
    ["Basic", "Backend", "REST API development with basic endpoints", "2-4 days", 60],
    ["Standard", "Backend", "API with authentication , admin panel and database integration", "10-14 days", 220],
    ["Premium", "Backend", "Complex backend system with microservices and Robust, cloud-integrated architecture built for scalability and real-time data handling", "20-30 days", 400],

    // Full Stack
    ["Basic", "Full Stack", "Responsive 3-page website with basic backend features for data handling and form submission.", "5-7 days", 70],
    ["Standard", "Full Stack", "Full-featured web app with user dashboard and admin panel", "14-21 days", 300],
    ["Premium", "Full Stack", "Enterprise-grade full stack solution", "25-35 days", 600],

    // E-Commerce
    ["Basic", "E-Commerce", "Store with 10 products and basic cart and payment functionality", "5-7 days", 80],
    ["Standard", "E-Commerce", "50 products with payment gateway integration", "10-15 days", 260],
    ["Premium", "E-Commerce", "Complete Multi-vendor marketplace and complete e-commerce website with All required advanced features", "30-45 days", 700],

    // Web App
    ["Basic", "Web App", "Simple web application with core functionality", "4-7 days", 50],
    ["Standard", "Web App", "Medium complexity app with user accounts", "8-12 days", 200],
    ["Premium", "Web App", "Complex high performed web application with real-time and all important features", "25-35 days", 550],

    // UI/UX Design for Websites
    ["Basic", "UI/UX Design for Websites", "Design for 3 pages in Figma", "3-5 days", 40],
    ["Standard", "UI/UX Design for Websites", "Complete website design with prototype", "7-10 days", 120],
    ["Premium", "UI/UX Design for Websites", "Full design system with animations", "12-15 days", 250],

    // Landing Page Design
    ["Basic", "Landing Page Design", "Single page design with basic important sections", "2-3 days", 35],
    ["Standard", "Landing Page Design", "Interactive responsive landing page with animations", "4-6 days", 85],
    ["Premium", "Landing Page Design", "Advanced landing page with A/B testing setup and with all goods", "7-10 days", 205],

    // Custom Web Solutions
    ["Basic", "Custom Web Solutions", "Tailored solution for simple requirements", "7-10 days", 75],
    ["Standard", "Custom Web Solutions", "Custom web application with unique features", "15-25 days", 350],
    ["Premium", "Custom Web Solutions", "Enterprise-grade custom solution with highly performed automation and advanced integrations", "25-40 days", 900]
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
    const pricePKR = Math.round(pkg.price * conversionRate / 2 );
    const priceInPKR = Math.round(pricePKR  - (pricePKR / 5));
    const message = `Hi! I'm interested in your ${pkg.tier} ${pkg.category} package.\n\nPackage Details:\n- Description: ${pkg.description}\n- Delivery: ${pkg.delivery}\n- Price: ${currency === "USD" ? `$${pkg.price}` : `${priceInPKR.toLocaleString()} PKR`}\n\nPlease contact me to discuss this further.`;
    const whatsappUrl = `https://wa.me/923243295731?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const formatPrice = (price) => {
    if (currency === "PKR") {
      const pkPrice = Math.round(price * conversionRate / 2 ); // 20% discount for PKR
 const pkrPrice = Math.round(pkPrice  - (pkPrice / 5))
      return `${pkrPrice.toLocaleString()} PKR`;
    }
    return `$${price}`;
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-violet-400 font-mono">
          Web Development Services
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
                    className="flex-1 bg-gradient-to-r from-lime-500 to-lime-700 hover:from-lime-400 hover:to-lime-600 text-white font-mono py-2 px-4 rounded-lg transition-all animate-fadeIn duration-300 hover:shadow-lg hover:shadow-lime-500/30"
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

export default WebDev;