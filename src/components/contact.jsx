import React, { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const formData = new FormData(form);
    const response = await fetch("https://formspree.io/f/mkgzqlad", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 5000); // Hide after 5s
    } else {
      alert("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen text-white px-6 py-20">
      <div className="max-w-xl mx-auto">
        <h2 className="text-4xl font-bold text-violet-400 mb-8 text-center drop-shadow-[0_0_10px_#a855f7]">
          Contact Me
        </h2>

        {/* ✅ Success message */}
        {submitted && (
          <div className="bg-green-900 border border-lime-400 text-lime-300 px-4 py-3 mb-6 rounded shadow-md text-sm text-center">
            ✅ Your message has been sent successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 text-lime-300">Your Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2 bg-black border border-violet-700 rounded-md focus:outline-none focus:border-lime-400 text-white"
            />
          </div>

          <div>
            <label className="block mb-2 text-lime-300">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-2 bg-black border border-violet-700 rounded-md focus:outline-none focus:border-lime-400 text-white"
            />
            <div>
            <label className="block mb-2 text-lime-300">Country</label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2 bg-black border border-violet-700 rounded-md focus:outline-none focus:border-lime-400 text-white"
            />
          </div>
          </div>

          <div>
            <label className="block mb-2 text-lime-300">Message</label>
            <textarea
              name="message"
              rows="5"
              required
              className="w-full px-4 py-2 bg-black border border-violet-700 rounded-md focus:outline-none focus:border-lime-400 text-white"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-violet-600 to-purple-800 text-white font-semibold rounded-md hover:from-lime-400 hover:to-lime-500 hover:text-black transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
