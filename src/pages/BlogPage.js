import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All",
  "Software Engineering",
  "Frontend & UI",
  "Cloud & Backend",
  "Data Science",
];

const articles = [
  {
    id: 1,
    title: "Building Scalable UI Components with React & Chakra UI",
    category: "Frontend & UI",
    readTime: "7 min read",
    date: "Aug 12, 2026",
    summary:
      "Learn how to compose flexible design systems using Chakra UI, Formik state management, and schema-based Yup validations.",
    author: {
      name: "Marcus Vance",
      role: "Lead Frontend Instructor",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    },
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    tags: ["React", "Chakra UI", "Formik"],
    accent: "bg-blue-600",
  },
  {
    id: 2,
    title: "Optimizing Complex MySQL Queries for High Throughput Applications",
    category: "Cloud & Backend",
    readTime: "10 min read",
    date: "Aug 04, 2026",
    summary:
      "A deep dive into index structures, EXPLAIN analysis, and foreign key optimization techniques for relational databases.",
    author: {
      name: "David Miller",
      role: "Database Architect",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    },
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop",
    tags: ["MySQL", "SQL", "Backend"],
    accent: "bg-emerald-600",
  },
  {
    id: 3,
    title: "Understanding Vector Spaces & Eigenvalues in Machine Learning",
    category: "Data Science",
    readTime: "12 min read",
    date: "Jul 28, 2026",
    summary:
      "Demystifying core linear algebra concepts behind dimensionality reduction techniques like Principal Component Analysis (PCA).",
    author: {
      name: "Dr. Aris Thorne",
      role: "AI Research Fellow",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    },
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=600&auto=format&fit=crop",
    tags: ["Linear Algebra", "AI", "Math"],
    accent: "bg-indigo-600",
  },
  {
    id: 4,
    title: "Bridging Desktop Forms & Web Interfaces with Modern Frameworks",
    category: "Software Engineering",
    readTime: "6 min read",
    date: "Jul 19, 2026",
    summary:
      "How classic desktop form concepts translate to modern reactive state models and event-driven component architectures.",
    author: {
      name: "Dr. Elena Rostova",
      role: "Head of Curriculum",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop",
    tags: ["Web Dev", "Architecture", "Forms"],
    accent: "bg-amber-600",
  },
  {
    id: 5,
    title: "Mastering Design Tokens in Figma for Developer Handoffs",
    category: "Frontend & UI",
    readTime: "5 min read",
    date: "Jul 08, 2026",
    summary:
      "Streamline your product pipeline by exporting standardized color palettes, typography, and spacing directly to CSS variables.",
    author: {
      name: "Sophia Chen",
      role: "UI/UX Lead",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    },
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=600&auto=format&fit=crop",
    tags: ["Figma", "UI/UX", "Design Systems"],
    accent: "bg-rose-600",
  },
  {
    id: 6,
    title: "Containerizing Node.js Microservices with Docker and Kubernetes",
    category: "Cloud & Backend",
    readTime: "9 min read",
    date: "Jun 30, 2026",
    summary:
      "Step-by-step tutorial on writing production-ready Dockerfiles and managing container orchestration across cloud environments.",
    author: {
      name: "Priya Sharma",
      role: "Cloud Architect",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
    },
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=600&auto=format&fit=crop",
    tags: ["Docker", "Node.js", "DevOps"],
    accent: "bg-cyan-600",
  },
];

export default function BlogPage() {
  const [activeArticle, setActiveArticle] = useState(articles[0]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((art) => {
    const matchesCategory =
      selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen py-10 px-4 sm:px-8 font-sans space-y-16">
      
      {/* SECTION 1: Featured Interactive Split Reader */}
      <section className="max-w-7xl mx-auto space-y-8">
        <div className="border-b border-slate-200 pb-5">
          <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
            The Journal
          </span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
            Featured Insights & Perspectives
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Reader Preview */}
          <div className="lg:col-span-5 sticky top-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArticle.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md font-semibold">
                      {activeArticle.category}
                    </span>
                    <span>{activeArticle.date}</span>
                  </div>

                  <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">
                    {activeArticle.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeArticle.summary}
                  </p>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={activeArticle.author.avatar}
                        alt={activeArticle.author.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{activeArticle.author.name}</p>
                        <p className="text-xs text-slate-500">{activeArticle.author.role}</p>
                      </div>
                    </div>

                    <button className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm">
                      Read Article →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Inspector Stream */}
          <div className="lg:col-span-7 space-y-4">
            {articles.slice(0, 4).map((art) => {
              const isSelected = activeArticle.id === art.id;

              return (
                <motion.div
                  key={art.id}
                  onClick={() => setActiveArticle(art)}
                  whileHover={{ x: 4 }}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all relative overflow-hidden ${
                    isSelected
                      ? "bg-white border-slate-900 shadow-md"
                      : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <div
                    className={`absolute top-0 left-0 bottom-0 w-1.5 ${art.accent} ${
                      isSelected ? "opacity-100" : "opacity-0"
                    } transition-opacity`}
                  />

                  <div className="flex justify-between items-start gap-4">
                    <span className="text-xs font-semibold text-slate-400">
                      {art.date}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">{art.category}</span>
                      <span>• {art.readTime}</span>
                    </div>
                  </div>

                  <div className="mt-2 space-y-1">
                    <h3 className="text-lg font-bold text-slate-900 transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>By {art.author.name}</span>
                    <span className="font-semibold text-slate-900">Preview Article →</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Searchable & Filterable Echooling News Section */}
      <section className="max-w-7xl mx-auto space-y-8 pt-8 border-t border-slate-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              All Latest Articles
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Filter articles by topic or search for specific concepts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Search topics, authors, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-full sm:w-64"
            />

            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const count =
                  cat === "All"
                    ? articles.length
                    : articles.filter((a) => a.category === cat).length;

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
        </div>

        <AnimatePresence mode="wait">
          {filteredArticles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white rounded-3xl border border-gray-200/80 p-8"
            >
              <p className="text-gray-500 font-semibold text-sm">No articles match your search criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-4 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
              >
                Reset Filters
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
              {filteredArticles.map((art) => (
                <motion.article
                  key={art.id}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                        {art.category}
                      </span>

                      <div className="absolute bottom-3 left-4 text-white text-xs font-semibold flex items-center gap-2">
                        <span>{art.date}</span>
                        <span>•</span>
                        <span className="text-blue-300">{art.readTime}</span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                        {art.title}
                      </h3>

                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                        {art.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {art.tags.map((tag) => (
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

                  <div className="p-6 pt-0 border-t border-gray-100 mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={art.author.avatar}
                        alt={art.author.name}
                        className="w-8 h-8 rounded-full object-cover border border-blue-100"
                      />
                      <div>
                        <p className="text-xs font-bold text-gray-900">{art.author.name}</p>
                        <p className="text-[10px] text-gray-500 font-medium">{art.author.role}</p>
                      </div>
                    </div>

                    <button className="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Read <span>→</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}