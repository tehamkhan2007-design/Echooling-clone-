import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All",
  "Software Architecture",
  "Frontend & UI",
  "Backend & Cloud",
  "Data Science",
];

const instructors = [
  {
    name: "Dr. Elena Rostova",
    role: "Head of Curriculum",
    category: "Software Architecture",
    specialty: "Full-Stack Architecture & Distributed Systems",
    bio: "Ex-Google Lead Engineer with 12+ years of software development and academic research experience.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    coursesCount: 5,
    studentsCount: "12.4k",
    rating: 4.9,
  },
  {
    name: "Marcus Vance",
    role: "Lead Frontend Instructor",
    category: "Frontend & UI",
    specialty: "React, Modern UI Systems & Animation",
    bio: "Senior React Specialist and open-source contributor focused on high-performance design systems.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    coursesCount: 4,
    studentsCount: "8.1k",
    rating: 4.9,
  },
  {
    name: "Sophia Chen",
    role: "UI/UX & Design Lead",
    category: "Frontend & UI",
    specialty: "Figma, User Research & Design Systems",
    bio: "Product designer with extensive experience launching user-centered apps for Silicon Valley startups.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    coursesCount: 4,
    studentsCount: "9.6k",
    rating: 4.8,
  },
  {
    name: "David Miller",
    role: "Database & Backend Specialist",
    category: "Backend & Cloud",
    specialty: "Node.js, MySQL & Cloud Infrastructure",
    bio: "Database architect and cloud systems specialist helping developers build scalable backend architectures.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    coursesCount: 3,
    studentsCount: "5.2k",
    rating: 4.7,
  },
  {
    name: "Dr. Aris Thorne",
    role: "Principal AI Research Fellow",
    category: "Data Science",
    specialty: "Linear Algebra & Machine Learning",
    bio: "Computational mathematician specializing in vector space transformations and neural network modeling.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    coursesCount: 6,
    studentsCount: "14.2k",
    rating: 5.0,
  },
  {
    name: "Priya Sharma",
    role: "Senior Cloud Architect",
    category: "Backend & Cloud",
    specialty: "DevOps, Microservices & Docker",
    bio: "Former Amazon AWS Solutions Architect teaching enterprise deployment and containerization.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
    coursesCount: 3,
    studentsCount: "7.4k",
    rating: 4.8,
  },
  {
    name: "Lucas Fernandez",
    role: "Senior Mobile Developer",
    category: "Frontend & UI",
    specialty: "React Native & Cross-Platform UI",
    bio: "Mobile app developer with over 20+ published applications across iOS App Store and Google Play.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    coursesCount: 2,
    studentsCount: "4.8k",
    rating: 4.9,
  },
  {
    name: "Dr. Karen O'Connor",
    role: "Data Systems Director",
    category: "Data Science",
    specialty: "Big Data Pipelines & SQL Optimization",
    bio: "Analytics lead training developers in high-throughput data pipelines and relational schema design.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    coursesCount: 4,
    studentsCount: "11.1k",
    rating: 4.9,
  },
];

export default function InstructorsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredInstructors = instructors.filter((inst) =>
    selectedCategory === "All" ? true : inst.category === selectedCategory
  );

  return (
    <div className="bg-slate-50 min-h-screen py-10 space-y-12">
      {/* 1. Hero Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white p-8 sm:p-12 shadow-2xl">
          {/* Decorative Glowing Orbs */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 -mb-16 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Banner Header Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                World-Class Faculty
              </span>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Learn directly from <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">
                  Industry Pioneers & Leaders
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Our faculty consists of former senior engineers from Google, AWS, and Silicon Valley startups dedicated to bringing real-world expertise into your learning path.
              </p>

              {/* Quick Metrics Header */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 max-w-md">
                <div>
                  <div className="text-2xl font-black text-white">8+</div>
                  <div className="text-xs text-slate-400 font-medium">Core Mentors</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-cyan-400">70k+</div>
                  <div className="text-xs text-slate-400 font-medium">Students Taught</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-indigo-400">4.9★</div>
                  <div className="text-xs text-slate-400 font-medium">Avg Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Banner Spotlight Card */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-6 shadow-2xl relative">
                <span className="absolute -top-3 right-6 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-950/80 border border-amber-500/40 px-3 py-1 rounded-full">
                  Spotlight
                </span>
                <div className="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
                    alt="Dr. Elena Rostova"
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-white">Dr. Elena Rostova</h4>
                    <p className="text-xs text-blue-300 font-semibold">Head of Curriculum</p>
                    <p className="text-xs text-slate-400 mt-0.5">Ex-Google Lead Engineer</p>
                  </div>
                </div>
                <p className="text-xs text-slate-200 mt-4 leading-relaxed bg-black/20 p-3 rounded-xl border border-white/5">
                  "Our mission is to bridge theoretical computer science with hands-on enterprise software engineering."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Filter & Instructors Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        {/* Category Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Faculty Directory
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Filter mentors by discipline or specialization.
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? instructors.length
                  : instructors.filter((i) => i.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      selectedCategory === cat
                        ? "bg-white/20 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Instructors Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredInstructors.map((inst) => (
              <motion.div
                key={inst.name}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between relative group"
              >
                {/* Category Pill Tag */}
                <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                  {inst.category.split(" ")[0]}
                </span>

                <div>
                  <div className="relative w-28 h-28 mx-auto mb-4">
                    <img
                      src={inst.image}
                      alt={inst.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop";
                      }}
                      className="w-28 h-28 rounded-full object-cover border-4 border-blue-50 shadow-sm group-hover:border-blue-100 transition-all"
                    />
                    <div className="absolute bottom-0 right-0 bg-amber-400 text-slate-900 text-[11px] font-black px-2 py-0.5 rounded-full border-2 border-white shadow-sm flex items-center gap-0.5">
                      <span>★</span>
                      <span>{inst.rating}</span>
                    </div>
                  </div>

                  <div className="text-center space-y-1">
                    <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {inst.name}
                    </h3>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                      {inst.role}
                    </p>
                    <p className="text-xs text-gray-500 font-semibold line-clamp-1">
                      {inst.specialty}
                    </p>
                  </div>

                  <p className="text-xs text-gray-600 mt-4 leading-relaxed text-center line-clamp-3">
                    {inst.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between text-xs text-gray-500 font-semibold">
                  <span className="flex items-center gap-1">
                    📚 <span>{inst.coursesCount} Courses</span>
                  </span>
                  <span className="flex items-center gap-1">
                    👥 <span>{inst.studentsCount} Students</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}