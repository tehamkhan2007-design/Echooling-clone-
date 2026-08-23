import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
  };

  return (
    <footer className="bg-slate-900 text-gray-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-slate-800">
          
          {/* Brand & Description Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-xl shadow-lg">
                  E
                </span>
                Eschooling
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              There are course and event custom post types so you can easily
              create and manage course, events.
            </p>

            {/* Contact Details */}
            <div className="space-y-3">
              <a
                href="tel:+40276244183"
                className="flex items-center gap-3 text-sm font-semibold text-white hover:text-blue-400 transition-colors duration-200"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 text-xs">
                  📞
                </span>
                +(402) 762 441 83
              </a>

              <a
                href="mailto:info@echooling.com"
                className="flex items-center gap-3 text-sm font-semibold text-white hover:text-blue-400 transition-colors duration-200"
              >
                <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 text-xs">
                  ✉️
                </span>
                info@eschooling.com
              </a>
            </div>
          </div>

          {/* Column 1: About Us */}
          <div>
            <h3 className="text-white text-base font-bold mb-5 tracking-wide">
              About Us
            </h3>
            <ul className="space-y-3 text-sm font-medium text-gray-400">
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-blue-400 transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-blue-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/career" className="hover:text-blue-400 transition-colors">
                  Career
                </Link>
              </li>
              <li>
                <Link to="/become-a-teacher" className="hover:text-blue-400 transition-colors">
                  Become a Teacher
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h3 className="text-white text-base font-bold mb-5 tracking-wide">
              Useful Links
            </h3>
            <ul className="space-y-3 text-sm font-medium text-gray-400">
              <li>
                <Link to="/library" className="hover:text-blue-400 transition-colors">
                  Browse Library
                </Link>
              </li>
              <li>
                <Link to="/library" className="hover:text-blue-400 transition-colors">
                  Library
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-blue-400 transition-colors">
                  Partners
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-blue-400 transition-colors">
                  News & Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-blue-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/tutorials" className="hover:text-blue-400 transition-colors">
                  Tutorials
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div>
            <h3 className="text-white text-base font-bold mb-5 tracking-wide">
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Get the latest Echooling news delivered to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-800 border border-slate-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm py-3 px-4 rounded-xl transition duration-200 shadow-lg shadow-blue-600/30"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Legal / Copyright Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Echooling. All rights reserved.</p>
          
          <div className="flex gap-6 font-medium">
            <Link to="/privacy-policy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}