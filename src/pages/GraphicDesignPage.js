import { useState } from "react";
import { motion } from "framer-motion";

const modules = [
  {
    title: "Module 1: Fundamentals of Graphic Design",
    duration: "2 Weeks",
    topics: ["Color Theory & Harmony", "Typography Rules", "Layout Grids & Composition", "Brand Identity Basics"],
  },
  {
    title: "Module 2: Figma & UI/UX Design Systems",
    duration: "3 Weeks",
    topics: ["Wireframing & Prototyping", "Figma Components & Variants", "Design Systems", "Usability Testing"],
  },
  {
    title: "Module 3: Adobe Illustrator & Vector Art",
    duration: "3 Weeks",
    topics: ["Logo Creation", "Vector Illustration", "Pen Tool Techniques", "Exporting for Print & Web"],
  },
];

export default function GraphicDesignPage() {
  const [openModule, setOpenModule] = useState(0);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="bg-purple-500/30 text-purple-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-purple-400/30">
              Design Track
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Graphic Design & UI/UX Masterclass
            </h1>
            <p className="text-purple-100 text-base sm:text-lg leading-relaxed">
              Transform ideas into stunning visual designs. Master Figma, Adobe Creative Cloud, and design systems to launch your creative career.
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-purple-200 pt-2">
              <span>⏱ 8 Weeks</span>
              <span>🎨 Beginner Friendly</span>
              <span>⭐ 4.8 (890 reviews)</span>
            </div>
          </div>

          <div className="bg-white text-gray-900 p-6 rounded-2xl shadow-lg w-full lg:w-80 space-y-4">
            <div className="text-3xl font-extrabold text-purple-600">$399 <span className="text-sm font-normal text-gray-500">/ full course</span></div>
            <p className="text-xs text-gray-500">Includes lifetime access, design feedback, and certificate.</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl shadow-md transition"
            >
              Enroll Now
            </motion.button>
          </div>
        </div>

        {/* Syllabus & Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Curriculum Breakdown</h2>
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
                        <span className="text-xs font-semibold text-purple-600">{mod.duration}</span>
                      </div>
                      <span className="text-gray-400 font-bold">{isOpen ? "▲" : "▼"}</span>
                    </button>

                    {isOpen && (
                      <ul className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mod.topics.map((topic, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="text-purple-600 font-bold">•</span> {topic}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-fit space-y-6">
            <h3 className="font-bold text-gray-900 text-xl">Tools You Will Master</h3>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 bg-purple-50 rounded-xl font-bold text-purple-700 text-sm">Figma</div>
              <div className="p-3 bg-purple-50 rounded-xl font-bold text-purple-700 text-sm">Illustrator</div>
              <div className="p-3 bg-purple-50 rounded-xl font-bold text-purple-700 text-sm">Photoshop</div>
              <div className="p-3 bg-purple-50 rounded-xl font-bold text-purple-700 text-sm">InDesign</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}