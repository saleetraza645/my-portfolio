import { useState, useEffect } from "react";
import { FaLaptop } from "react-icons/fa";

const GraphicsDesigning = () => {
  const [currency, setCurrency] = useState("USD");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [conversionRate] = useState(275); // PKR to USD rate

  const categories = [
    "All",
    "Logo Design",
    "Brand Identity",
    "Social Media Graphics",
    "Print Design",
    "Packaging Design",
    "Illustration",
    "UI/UX Design",
    "Custom Design Solutions"
  ];

  const packages = [
    // Logo Design
    ["Basic", "Logo Design", "3 logo concepts, 3 color option, 2 free revisions.", "2-4 days", 35],
    ["Standard", "Logo Design", "5 custom logo concepts with full colors and 5 revisions.", "4-6 days", 80],
    ["Premium", "Logo Design", "15 concepts + revisions with brand guidelines", "5-8 days", 180],

    // Brand Identity
    ["Basic", "Brand Identity", "Logo + business card + letterhead design", "3-5 days", 30],
    ["Standard", "Brand Identity", "Full brand kit (logo, colors, typography, 3 collateral items)", "5-7 days", 80],
    ["Premium", "Brand Identity", "Complete brand identity with style guide and assets", "8-12 days", 165],

    // Social Media Graphics
    ["Basic", "Social Media Graphics", "5 custom social media posts (1 platform)", "2-3 days", 20],
    ["Standard", "Social Media Graphics", "15 posts (3 platforms)", "4-6 days", 75],
    ["Premium", "Social Media Graphics", "Monthly content (35 assets across all platforms)", "Ongoing", 200],

    // Print Design
    ["Basic", "Print Design", "Flyer or brochure design (single page)", "2-3 days", 25],
    ["Standard", "Print Design", "Multi-page brochure or catalog design", "4-6 days", 65],
    ["Premium", "Print Design", "Complete print collateral package", "7-10 days", 130],

    // Packaging Design
    ["Basic", "Packaging Design", "Label or simple packaging design", "5-7 days", 40],
    ["Standard", "Packaging Design", "Complete packaging design (3-5 variations)", "7-10 days", 90],
    ["Premium", "Packaging Design", "Full packaging suite with 3D mockups", "10-14 days", 300],

    // Illustration
    ["Basic", "Illustration", "Simple vector illustration (single concept)", "3-5 days", 75],
    ["Standard", "Illustration", "Detailed illustration with 2 revisions", "5-7 days", 150],
    ["Premium", "Illustration", "Complex illustration series (3+ artworks)", "7-10 days", 300],

    // UI/UX Design
    ["Basic", "UI/UX Design", "3 screen designs for app/website", "5-7 days", 120],
    ["Standard", "UI/UX Design", "Complete user flow (8-10 screens)", "7-10 days", 350 ],
    ["Premium", "UI/UX Design", "Full UI/UX with prototyping and testing", "10-14 days", 600],

    // Custom Design Solutions
    ["Basic", "Custom Design Solutions", "Tailored design for small projects", "5-7 days", 120],
    ["Standard", "Custom Design Solutions", "Custom design package with multiple deliverables", "7-10 days", 225],
    ["Premium", "Custom Design Solutions", "Enterprise-level design solutions", "14-21 days", 475]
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
    const priceInPKR = Math.round(pricePKR - (pricePKR / 100 * 5));
    const message = `Hi! I'm interested in your ${pkg.tier} ${pkg.category} package.\n\nPackage Details:\n- ${pkg.description}\n- Delivery: ${pkg.delivery}\n- Price: ${currency === "USD" ? `$${pkg.price}` : `${priceInPKR.toLocaleString()} PKR`}\n\nPlease contact me to discuss this design project.`;
    const whatsappUrl = `https://wa.me/923243295731?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const formatPrice = (price) => {
    if (currency === "PKR") {
      const pkPrice = Math.round(price * conversionRate/2); // 10% discount for PKR
    const  pkrPrice = Math.ceil(Math.round(pkPrice - (pkPrice / 100 * 5)))
      return `${pkrPrice.toLocaleString()} PKR`;
    }
    return `$${price}`;
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-violet-400 font-mono mb-4">
            Professional Graphic Design Services
          </h1>
          <p className="text-lime-300 font-mono max-w-3xl mx-auto">
            Transform your brand with stunning visual designs. From logos to complete brand identities, 
            we create impactful visuals that communicate your message effectively.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="w-full md:w-auto">
            <label className="text-lime-300 font-mono mr-2">Design Category:</label>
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
                  <p className="text-sm text-lime-300 font-mono">{pkg.tier} Package</p>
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
                   ({formatPrice(pkg.price)})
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
                    Contact Designer
                    <FaLaptop className="inline ml-2" />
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

export default GraphicsDesigning;