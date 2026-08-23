import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMobileDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { duration: 0.2, ease: "easeOut" } 
    },
    exit: { 
      opacity: 0, 
      y: 8, 
      scale: 0.98, 
      transition: { duration: 0.15, ease: "easeIn" } 
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: "easeInOut" } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.25, ease: "easeInOut" } },
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs"
    >
      {/* Top Bar */}
      <div className="hidden lg:block bg-gradient-to-r from-blue-700 to-blue-600 text-white border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2 text-xs font-medium tracking-wide">
          <div className="flex items-center gap-6">
            <a href="tel:+40276244183" className="flex items-center gap-1.5 hover:text-blue-100 transition">
              <span>📞</span>
              <span>+402 762 441 83</span>
            </a>
            <a href="mailto:info@echooling.com" className="flex items-center gap-1.5 hover:text-blue-100 transition">
              <span>✉</span>
              <span>info@eschooling.com</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="hover:text-blue-200 transition cursor-pointer">Facebook</span>
            <span className="text-blue-400">•</span>
            <span className="hover:text-blue-200 transition cursor-pointer">Twitter</span>
            <span className="text-blue-400">•</span>
            <span className="hover:text-blue-200 transition cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3.5">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-700 to-blue-500 text-white flex items-center justify-center font-black text-xl shadow-md shadow-blue-600/20"
          >
            E
          </motion.div>
          <span className="text-2xl font-black tracking-tight text-gray-900 group-hover:text-blue-600 transition duration-200">
            Eschooling
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-700">
          <Link to="/" className="hover:text-blue-600 transition duration-150">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-600 transition duration-150">
            About
          </Link>

          {/* Courses Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => setOpenDropdown("courses")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="flex items-center gap-1.5 hover:text-blue-600 focus:outline-none transition duration-150 cursor-pointer">
              <span>Courses</span>
              <motion.span
                animate={{ rotate: openDropdown === "courses" ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-[10px] text-gray-400"
              >
                ▼
              </motion.span>
            </button>
            <AnimatePresence>
              {openDropdown === "courses" && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute left-0 top-full w-52 bg-white shadow-2xl rounded-2xl border border-gray-100 p-2 space-y-1"
                >
                  <Link
                    to="/courses"
                    className="block px-3.5 py-2.5 text-xs font-semibold text-gray-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    All Courses
                  </Link>
                  <Link
                    to="/courses/web-development"
                    className="block px-3.5 py-2.5 text-xs font-semibold text-gray-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Web Development
                  </Link>
                  <Link
                    to="/courses/design"
                    className="block px-3.5 py-2.5 text-xs font-semibold text-gray-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Graphic Design
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pages Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => setOpenDropdown("pages")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="flex items-center gap-1.5 hover:text-blue-600 focus:outline-none transition duration-150 cursor-pointer">
              <span>Pages</span>
              <motion.span
                animate={{ rotate: openDropdown === "pages" ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-[10px] text-gray-400"
              >
                ▼
              </motion.span>
            </button>
            <AnimatePresence>
              {openDropdown === "pages" && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute left-0 top-full w-52 bg-white shadow-2xl rounded-2xl border border-gray-100 p-2 space-y-1"
                >
                  <Link
                    to="/events"
                    className="block px-3.5 py-2.5 text-xs font-semibold text-gray-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Events
                  </Link>
                  <Link
                    to="/instructors"
                    className="block px-3.5 py-2.5 text-xs font-semibold text-gray-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    Instructors
                  </Link>
                  <Link
                    to="/faq"
                    className="block px-3.5 py-2.5 text-xs font-semibold text-gray-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    FAQ
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/blog" className="hover:text-blue-600 transition duration-150">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-blue-600 transition duration-150">
            Contact
          </Link>
        </div>

        {/* Search & Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400 text-xs">
              🔍
            </span>
            <input
              className="w-44 bg-gray-100/80 hover:bg-gray-100 border border-transparent focus:border-blue-500 rounded-full pl-8 pr-4 py-1.5 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all duration-200"
              placeholder="Search tracks..."
            />
          </div>
          <Link
            to="/courses"
            className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition duration-200 shadow-md shadow-blue-600/20 active:scale-95"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-xl text-gray-800 hover:bg-gray-100 transition focus:outline-none"
          aria-label="Toggle Menu"
        >
          <span className="text-2xl font-bold">{open ? "✕" : "☰"}</span>
        </motion.button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="lg:hidden border-t border-gray-100 bg-white overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 space-y-4 text-sm font-semibold text-gray-800">
              
              {/* Search Bar Mobile */}
              <div className="relative mb-2">
                <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 text-xs">🔍</span>
                <input
                  className="w-full bg-gray-100 border border-transparent focus:border-blue-500 rounded-xl pl-9 pr-4 py-2.5 text-xs font-medium focus:bg-white focus:outline-none"
                  placeholder="Search courses..."
                />
              </div>

              <Link onClick={() => setOpen(false)} to="/" className="hover:text-blue-600 py-1 transition">
                Home
              </Link>
              <Link onClick={() => setOpen(false)} to="/about" className="hover:text-blue-600 py-1 transition">
                About
              </Link>

              {/* Mobile Courses Dropdown */}
              <div className="border-y border-gray-100 py-2">
                <button
                  onClick={() => toggleMobileDropdown("mobile-courses")}
                  className="flex items-center justify-between w-full py-1.5 text-left hover:text-blue-600 transition"
                >
                  <span>Courses</span>
                  <motion.span
                    animate={{ rotate: openDropdown === "mobile-courses" ? 180 : 0 }}
                    className="text-xs text-gray-400"
                  >
                    ▼
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openDropdown === "mobile-courses" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 mt-2 space-y-2 border-l-2 border-blue-600 overflow-hidden bg-gray-50/50 rounded-r-xl py-2"
                    >
                      <Link
                        onClick={() => setOpen(false)}
                        to="/courses"
                        className="block text-xs font-medium text-gray-600 hover:text-blue-600 py-1"
                      >
                        All Courses
                      </Link>
                      <Link
                        onClick={() => setOpen(false)}
                        to="/courses/web-development"
                        className="block text-xs font-medium text-gray-600 hover:text-blue-600 py-1"
                      >
                        Web Development
                      </Link>
                      <Link
                        onClick={() => setOpen(false)}
                        to="/courses/design"
                        className="block text-xs font-medium text-gray-600 hover:text-blue-600 py-1"
                      >
                        Graphic Design
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Pages Dropdown */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => toggleMobileDropdown("mobile-pages")}
                  className="flex items-center justify-between w-full py-1.5 text-left hover:text-blue-600 transition"
                >
                  <span>Pages</span>
                  <motion.span
                    animate={{ rotate: openDropdown === "mobile-pages" ? 180 : 0 }}
                    className="text-xs text-gray-400"
                  >
                    ▼
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openDropdown === "mobile-pages" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 mt-2 space-y-2 border-l-2 border-blue-600 overflow-hidden bg-gray-50/50 rounded-r-xl py-2"
                    >
                      <Link
                        onClick={() => setOpen(false)}
                        to="/events"
                        className="block text-xs font-medium text-gray-600 hover:text-blue-600 py-1"
                      >
                        Events
                      </Link>
                      <Link
                        onClick={() => setOpen(false)}
                        to="/instructors"
                        className="block text-xs font-medium text-gray-600 hover:text-blue-600 py-1"
                      >
                        Instructors
                      </Link>
                      <Link
                        onClick={() => setOpen(false)}
                        to="/faq"
                        className="block text-xs font-medium text-gray-600 hover:text-blue-600 py-1"
                      >
                        FAQ
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link onClick={() => setOpen(false)} to="/blog" className="hover:text-blue-600 py-1 transition">
                Blog
              </Link>
              <Link onClick={() => setOpen(false)} to="/contact" className="hover:text-blue-600 py-1 transition">
                Contact
              </Link>

              <Link
                onClick={() => setOpen(false)}
                to="/courses"
                className="w-full text-center py-3 mt-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}