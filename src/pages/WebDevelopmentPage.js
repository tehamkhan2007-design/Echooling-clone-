import { useState } from "react";
import { motion } from "framer-motion";

const modules = [
  {
    title: "Module 1: HTML5, CSS3 & Responsive Design",
    duration: "2 Weeks",
    topics: ["Semantic HTML", "Flexbox & CSS Grid", "Tailwind CSS", "Mobile-First Design"],
  },
  {
    title: "Module 2: JavaScript ES6+ & DOM Manipulation",
    duration: "3 Weeks",
    topics: ["Async/Await & Promises", "DOM Events", "Fetch API & REST", "State Management"],
  },
  {
    title: "Module 3: React & Modern Frontend",
    duration: "4 Weeks",
    topics: ["JSX & Components", "Hooks (useState, useEffect)", "Context API", "Framer Motion"],
  },
  {
    title: "Module 4: Backend & Database Integration",
    duration: "3 Weeks",
    topics: ["Node.js & Express", "MySQL & Relational Databases", "RESTful APIs", "Authentication & JWT"],
  },
];

export default function WebDevelopmentPage() {
  const [openModule, setOpenModule] = useState(0);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="bg-blue-500/30 text-blue-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-blue-400/30">
              Full-Stack Career Track
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Web Development Bootcamp
            </h1>
            <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
              Master modern frontend and backend web development. Build real-world portfolio projects using React, Node.js, and modern CSS frameworks.
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-blue-200 pt-2">
              <span>⏱ 12 Weeks</span>
              <span>🎓 Beginner to Advanced</span>
              <span>⭐ 4.9 (1,240 reviews)</span>
            </div>
          </div>

          <div className="bg-white text-gray-900 p-6 rounded-2xl shadow-lg w-full lg:w-80 space-y-4">
            <div className="text-3xl font-extrabold text-blue-600">$499 <span className="text-sm font-normal text-gray-500">/ full course</span></div>
            <p className="text-xs text-gray-500">Includes lifetime access, code reviews, and certificate.</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition"
            >
              Enroll Now
            </motion.button>
          </div>
        </div>

        {/* Syllabus Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Curriculum Syllabus</h2>
            <div className="space-y-4">
              {modules.map((mod, index) => {
                const isOpen = openModule === index;
                return (
                  <div key={index} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                    <button
                      onClick={() => setOpenModule(isOpen ? null : index)}
                      className="w-full flex justify-between items-center text-left"
                    >
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{mod.title}</h3>
                        <span className="text-xs font-semibold text-blue-600">{mod.duration}</span>
                      </div>
                      <span className="text-gray-400 font-bold">{isOpen ? "▲" : "▼"}</span>
                    </button>

                    {isOpen && (
                      <ul className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mod.topics.map((topic, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="text-blue-600 font-bold">•</span> {topic}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Features Sidebar */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-fit space-y-6">
            <h3 className="font-bold text-gray-900 text-xl">What You'll Learn</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">✔ Build responsive web apps from scratch</li>
              <li className="flex gap-2">✔ Write clean, maintainable JavaScript code</li>
              <li className="flex gap-2">✔ Integrate APIs and manage application state</li>
              <li className="flex gap-2">✔ Deploy projects with Vercel and Netlify</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}