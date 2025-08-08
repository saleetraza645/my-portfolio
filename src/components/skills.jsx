import React from "react";

const skills = [
  { name: "HTML", color: "hover:bg-orange-500/20", border: "border-orange-500/30" },
  { name: "CSS", color: "hover:bg-blue-500/20", border: "border-blue-500/30" },
  { name: "Bootstrap", color: "hover:bg-purple-500/20", border: "border-purple-500/30" },
  { name: "JavaScript", color: "hover:bg-yellow-500/20", border: "border-yellow-500/30" },
  { name: "ES6", color: "hover:bg-amber-500/20", border: "border-amber-500/30" },
  { name: "React.js", color: "hover:bg-cyan-500/20", border: "border-cyan-500/30" },
  { name: "Tailwind CSS", color: "hover:bg-teal-500/20", border: "border-teal-500/30" },
  { name: "Redux", color: "hover:bg-violet-500/20", border: "border-violet-500/30" },
  { name: "MongoDB", color: "hover:bg-green-500/20", border: "border-green-500/30" },
  { name: "Express.js", color: "hover:bg-gray-500/20", border: "border-gray-500/30" },
  { name: "Node.js", color: "hover:bg-emerald-500/20", border: "border-emerald-500/30" },
  { name: "Git", color: "hover:bg-red-500/20", border: "border-red-500/30" },
  { name: "GitHub", color: "hover:bg-gray-400/20", border: "border-gray-400/30" },
  { name: "Web Designing", color: "hover:bg-pink-500/20", border: "border-pink-500/30" },
];

const Skills = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400 mb-4">
            My Skills
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden rounded-lg p-1 ${skill.border} border transition-all duration-300 hover:shadow-lg`}
            >
              <div className={`h-full p-4 sm:p-5 rounded-lg bg-gray-800/50 backdrop-blur-sm transition-all duration-500 ${skill.color}`}>
                <div className="flex flex-col items-center justify-center text-center">
                  <p className="text-white font-medium text-sm sm:text-base mb-1 transition-all duration-300 group-hover:translate-y-1">
                    {skill.name}
                  </p>
                  <div className="w-8 h-0.5 bg-lime-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform group-hover:translate-y-1" />
                </div>
              </div>
              
              {/* Animated background elements */}
              <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-lime-400/10" />
                <div className="absolute top-0 left-0 w-2 h-2 bg-lime-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-[20] transition-all duration-700 opacity-70" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I continuously enhance my skills to build modern, responsive, and high-performance web applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;