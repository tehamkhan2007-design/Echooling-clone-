import React, { useState, useRef } from "react";
import PopularCourses from "../Components/PopularCourses";

const categories = ["All", "Web Development", "Data Science", "Backend", "Design", "Computer Science", "Arts & Music"];

const allCourses = [
  {
    id: "c1",
    title: "Advanced React & Front-End Engineering",
    category: "Web Development",
    rating: 4.9,
    students: "1.2k",
    duration: "8 Weeks",
    accentColor: "from-blue-500 to-indigo-600",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    description:
      "Master component patterns, state management, UI libraries, and modern performance optimization.",
  },
  {
    id: "c2",
    title: "Linear Algebra & Computational Math",
    category: "Data Science",
    rating: 4.8,
    students: "850",
    duration: "10 Weeks",
    accentColor: "from-emerald-500 to-teal-600",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    description:
      "Vector spaces, matrix transformations, eigenvalues, and real-world application in algorithms.",
  },
  {
    id: "c3",
    title: "Full-Stack MySQL & Database Architecture",
    category: "Backend",
    rating: 4.7,
    students: "2.1k",
    duration: "6 Weeks",
    accentColor: "from-purple-500 to-pink-600",
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
    description:
      "Design robust schemas, write complex queries, and integrate secure backend connections.",
  },
  {
    id: "c4",
    title: "UI/UX & Design Systems with Tailwind",
    category: "Design",
    rating: 4.9,
    students: "940",
    duration: "5 Weeks",
    accentColor: "from-amber-500 to-orange-600",
    badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    description:
      "Build scalable, accessible component libraries and modern responsive user interfaces.",
  },
  {
    id: "c5",
    title: "Algorithm Design & Data Structures",
    category: "Computer Science",
    rating: 4.9,
    students: "3.4k",
    duration: "12 Weeks",
    accentColor: "from-cyan-500 to-blue-600",
    badgeBg: "bg-cyan-50 text-cyan-700 border-cyan-200",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    description:
      "Deep dive into computational complexity, graph algorithms, dynamic programming, and tree traversals.",
  },
  {
    id: "c6",
    title: "Dave Conservatoire: Complete Music Theory",
    category: "Arts & Music",
    rating: 4.9,
    students: "300k",
    duration: "Self-Paced",
    accentColor: "from-rose-500 to-red-600",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    description:
      "An entirely free world-class online music school teaching fundamental music theory and ear training.",
  },
];

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const sliderRef = useRef(null);

  const filteredCourses = allCourses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 370;
      sliderRef.current.scrollTo({
        left:
          direction === "left"
            ? sliderRef.current.scrollLeft - scrollAmount
            : sliderRef.current.scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen space-y-16">
      {/* Dynamic Hero Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 text-white p-8 sm:p-12 shadow-2xl">
          {/* Background Gradient Accents */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Banner Text Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                2026 Academic Catalog
              </span>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Master New Skills with <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">
                  Interactive Learning
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Explore hand-crafted tracks in Computer Science, Full-Stack Engineering, Linear Algebra, and Design Systems.
              </p>

              {/* Quick Search Input */}
              <div className="relative max-w-md pt-2">
                <input
                  type="text"
                  placeholder="Search courses, tools, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-lg transition-all"
                />
                <svg
                  className="w-5 h-5 absolute left-3.5 top-6 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>

              {/* Key Metrics Header */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 max-w-md">
                <div>
                  <div className="text-2xl font-black text-white">50+</div>
                  <div className="text-xs text-slate-400 font-medium">Bootcamps</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-cyan-400">98%</div>
                  <div className="text-xs text-slate-400 font-medium">Completion Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-indigo-400">4.9★</div>
                  <div className="text-xs text-slate-400 font-medium">Avg Rating</div>
                </div>
              </div>
            </div>

            {/* Featured Visual Spotlight */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative mx-auto max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
                  alt="Featured Course Spotlight"
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 px-2.5 py-1 rounded-md w-fit mb-2">
                    Featured Track
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    Algorithm Design & Data Structures
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Graph algorithms, complexity analysis, and tree traversals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <div className="max-w-7xl mx-auto px-6">
        <PopularCourses />
      </div>

      {/* All Courses Section with Categories */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Full Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2 tracking-tight">
              Explore All Courses
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll("left")}
              className="p-3 rounded-2xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-900 hover:text-white transition-all shadow-sm active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => handleScroll("right")}
              className="p-3 rounded-2xl bg-gray-900 text-white hover:bg-blue-600 transition-all shadow-md active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Carousel Container */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto py-4 px-1 snap-x snap-mandatory scrollbar-none"
        >
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="snap-start min-w-[310px] sm:min-w-[340px] max-w-[340px] bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-lg shadow-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${course.accentColor}`} />

              <div>
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <img
                    src={course.image}
                    alt={course.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className={`absolute top-3 left-3 text-[11px] font-bold px-3 py-1 rounded-full border backdrop-blur-md shadow-sm ${course.badgeBg}`}>
                    {course.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2.5 line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gray-50">
                <span className="text-xs font-semibold text-gray-500">
                  {course.students} students
                </span>
                <button className="text-xs font-bold bg-gray-900 text-white px-4 py-2.5 rounded-xl hover:bg-blue-600 transition-all">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}