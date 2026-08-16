import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Hackathons", "Workshops", "Webinars", "Career Expos"];

const eventsData = [
  {
    id: 1,
    title: "Annual Full-Stack Hackathon 2026",
    category: "Hackathons",
    date: "Oct 24–26, 2026",
    time: "09:00 AM EST",
    location: "Main Campus & Virtual",
    type: "Hybrid",
    speaker: "Dr. Elena Rostova",
    description: "48-hour challenge to build AI-augmented web apps with React, Node.js, and cloud backends.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 60,
    totalSpots: 200,
    tags: ["React", "AI", "Node.js"],
  },
  {
    id: 2,
    title: "Mastering React Server Components",
    category: "Workshops",
    date: "Nov 02, 2026",
    time: "02:00 PM EST",
    location: "Tech Auditorium B",
    type: "In-Person",
    speaker: "Marcus Vance",
    description: "Deep dive into Next.js App Router, SSR, and zero-bundle-size React architecture.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 12,
    totalSpots: 50,
    tags: ["React", "Next.js", "Performance"],
  },
  {
    id: 3,
    title: "Scaling MySQL & Distributed Databases",
    category: "Webinars",
    date: "Nov 10, 2026",
    time: "06:00 PM EST",
    location: "Zoom Live Stream",
    type: "Online",
    speaker: "David Miller",
    description: "Learn index optimization, sharding strategies, and schema migrations for enterprise loads.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 145,
    totalSpots: 300,
    tags: ["MySQL", "Backend", "Cloud"],
  },
  {
    id: 4,
    title: "Fall Tech & Software Engineering Career Expo",
    category: "Career Expos",
    date: "Nov 18, 2026",
    time: "10:00 AM EST",
    location: "Student Union Center",
    type: "In-Person",
    speaker: "University Placement Cell",
    description: "Network directly with recruiters from top tech companies, startups, and research labs.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 80,
    totalSpots: 500,
    tags: ["Networking", "Jobs", "Resume Review"],
  },
  {
    id: 5,
    title: "Linear Algebra & Neural Network Foundations",
    category: "Workshops",
    date: "Dec 01, 2026",
    time: "04:00 PM EST",
    location: "Lab 304 & Discord",
    type: "Hybrid",
    speaker: "Dr. Aris Thorne",
    description: "Understand matrices, vector spaces, and mathematical foundations driving modern AI models.",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 25,
    totalSpots: 60,
    tags: ["Math", "AI", "Python"],
  },
  {
    id: 6,
    title: "Design Systems in Figma to Code",
    category: "Webinars",
    date: "Dec 12, 2026",
    time: "01:00 PM EST",
    location: "YouTube Live",
    type: "Online",
    speaker: "Sophia Chen",
    description: "Bridge the gap between design tokens in Figma and production UI components in Tailwind.",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=600&auto=format&fit=crop",
    spotsLeft: 210,
    totalSpots: 400,
    tags: ["Figma", "UI/UX", "Tailwind"],
  },
];

export default function UpcomingEvents() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = eventsData.filter((evt) => {
    const matchesCategory = selectedCategory === "All" || evt.category === selectedCategory;
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 space-y-8">
      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Event Directory
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Filter upcoming sessions by event type or key topics.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <input
            type="text"
            placeholder="Search events, speakers, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-full sm:w-64"
          />

          {/* Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? eventsData.length
                  : eventsData.filter((e) => e.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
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
      </div>

      {/* Events Grid */}
      <AnimatePresence mode="wait">
        {filteredEvents.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white rounded-3xl border border-gray-200/80 p-8"
          >
            <p className="text-gray-500 font-semibold text-sm">No events found matching your criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 text-xs font-bold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={selectedCategory + searchQuery}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredEvents.map((evt) => (
              <motion.div
                key={evt.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Event Banner Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Category & Type Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                        {evt.category}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200 bg-indigo-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-indigo-400/30">
                        {evt.type}
                      </span>
                    </div>

                    {/* Date Tag */}
                    <div className="absolute bottom-3 left-4 text-white text-xs font-extrabold flex items-center gap-1.5">
                      <span>📅</span>
                      <span>{evt.date}</span>
                      <span className="text-indigo-300">• {evt.time}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
                      <span>📍</span>
                      <span className="line-clamp-1">{evt.location}</span>
                    </p>

                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                      {evt.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {evt.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer RSVP */}
                <div className="p-6 pt-0 border-t border-gray-100 mt-4 flex items-center justify-between">
                  <div className="text-[11px] font-medium text-gray-500">
                    <span className="font-bold text-gray-800">{evt.spotsLeft}</span> / {evt.totalSpots} spots left
                  </div>
                  <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm shadow-indigo-500/20">
                    RSVP Now
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}