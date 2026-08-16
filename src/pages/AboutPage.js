import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import AboutSection from "../Components/AboutSection";

const metrics = [
  { label: "Graduates Placed", value: "10,000+", note: "Across top global tech firms" },
  { label: "Course Completion Rate", value: "94%", note: "3x industry average" },
  { label: "Partner Companies", value: "250+", note: "Hiring directly from tracks" },
  { label: "Avg. Salary Increase", value: "+45%", note: "Post-graduation outcome" },
];

const coreValues = [
  {
    id: "mission",
    title: "Our Mission",
    icon: "🎯",
    content:
      "To democratize world-class technical education by offering flexible, career-focused learning paths that bridge the gap between academic theory and real-world tech requirements.",
  },
  {
    id: "vision",
    title: "Our Vision",
    icon: "🚀",
    content:
      "To empower 1 million developers and designers globally with practical skills, mentor-guided feedback, and direct industry network pathways by 2030.",
  },
  {
    id: "quality",
    title: "Quality Standard",
    icon: "⚡",
    content:
      "Every curriculum module is audited and co-authored by active industry leads from top tech firms, ensuring you learn only in-demand tools and frameworks.",
  },
];

const pillars = [
  {
    icon: "💻",
    title: "Project-First Mastery",
    desc: "Skip long, passive video lectures. Build production-grade React apps, schema-backed databases, and REST APIs right from week one.",
  },
  {
    icon: "🔍",
    title: "Rigorous Code Reviews",
    desc: "Get line-by-line feedback on every pull request from senior developers to learn clean code practices and performance patterns.",
  },
  {
    icon: "👥",
    title: "1-on-1 Micro-Mentorship",
    desc: "Weekly office hours with engineering leads help you debug blockers, refine design architectures, and prepare for interviews.",
  },
  {
    icon: "🚀",
    title: "Lifetime Track Access",
    desc: "Tech evolves fast. Enjoy perpetual access to updated curriculum modules, community forums, and career portal drops.",
  },
];

const teamMembers = [
  {
    name: "Dr. Elena Rostova",
    role: "Head of Curriculum",
    bio: "Ex-Google Lead Engineer with 12+ years in curriculum design and computer science education.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    specialty: "System Architecture",
  },
  {
    name: "Marcus Vance",
    role: "Lead Frontend Instructor",
    bio: "Senior React Specialist and open-source contributor focused on modern UI design systems and state management.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    specialty: "React & Chakra UI",
  },
  {
    name: "Sophia Chen",
    role: "Director of Student Success",
    bio: "Dedicated to student placement, mentorship programs, and partner-network career outreach across major tech hubs.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    specialty: "Career Strategy",
  },
];

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <div className="bg-gray-50 min-h-screen py-12 text-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* Page Header */}
        <div className="max-w-3xl">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-wider bg-blue-100/60 px-3 py-1.5 rounded-full border border-blue-200">
            Who We Are
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-4 tracking-tight leading-tight">
            Empowering Next-Gen Creators & Engineers
          </h1>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            Echooling is a practical-first online learning academy. We replace passive videos with hands-on projects, real code reviews, and industry-tailored tracks built for modern software teams.
          </p>
        </div>

        {/* Existing Visual Section */}
        <div className="bg-white p-8 rounded-3xl shadow-xs border border-gray-100 overflow-hidden">
          <AboutSection />
        </div>

        {/* Impact Metrics Banner */}
        <section className="bg-blue-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl shadow-blue-600/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-blue-500/50">
            {metrics.map((item, idx) => (
              <div key={item.label} className={`pt-4 lg:pt-0 ${idx !== 0 ? "lg:pl-8" : ""}`}>
                <p className="text-3xl sm:text-4xl font-black tracking-tight">{item.value}</p>
                <p className="text-sm font-bold mt-1 text-blue-100">{item.label}</p>
                <p className="text-xs text-blue-200/80 mt-1">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Mission / Vision Tabs */}
        <section className="bg-white p-8 sm:p-12 rounded-3xl shadow-xs border border-gray-100">
          <div className="mb-6">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Core Values</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">What Drives Echooling</h2>
          </div>

          <div className="flex flex-wrap gap-3 border-b border-gray-200 pb-6 mb-8">
            {coreValues.map((val) => (
              <button
                key={val.id}
                onClick={() => setActiveTab(val.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold transition-all duration-200 ${
                  activeTab === val.id
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>{val.icon}</span>
                <span>{val.title}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {coreValues
              .filter((val) => val.id === activeTab)
              .map((val) => (
                <motion.div
                  key={val.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-2xl space-y-3"
                >
                  <h3 className="text-2xl font-bold text-gray-900">{val.title}</h3>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{val.content}</p>
                </motion.div>
              ))}
          </AnimatePresence>
        </section>

        {/* How We Teach Differently - Learning Pillars */}
        <section className="space-y-8">
          <div>
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider bg-blue-100/60 px-3 py-1.5 rounded-full border border-blue-200">
              Methodology
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">How We Teach Differently</h2>
            <p className="text-sm text-gray-500 mt-1 max-w-xl">
              Traditional bootcamps focus on syntax memorization. We focus on building software engineering habits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs hover:border-blue-200 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl font-bold">
                    {pillar.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900">{pillar.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership & Instructors */}
        <section className="space-y-8">
          <div>
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider bg-blue-100/60 px-3 py-1.5 rounded-full border border-blue-200">
              Leadership & Mentors
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">Learn From Active Engineers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-600 shadow-sm"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                      <span className="text-xs font-semibold text-blue-600 block">{member.role}</span>
                      <span className="text-[10px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md mt-1 inline-block">
                        {member.specialty}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{member.bio}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-xs font-semibold text-blue-600">
                  <span>Mentoring Active Cohorts</span>
                  <button className="hover:underline text-[11px]">View Track →</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call To Action Banner */}
        <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black">Ready to accelerate your tech career?</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Explore our project-focused courses in Frontend Architecture, Backend Engineering, and Data Science.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <Link
              to="/courses"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-lg shadow-blue-600/30 text-center inline-block"
            >
              Explore All Courses
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors border border-slate-700 text-center inline-block"
            >
              Talk to Admissions
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}