import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-28 lg:py-40 overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1920&auto=format&fit=crop')`,
      }}
    >
      <div className="absolute inset-0 bg-slate-900/65"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-white">
        <motion.div
          className="max-w-2xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block bg-blue-600 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 shadow-sm"
          >
            Great Education For All
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6"
          >
            Learn Skills From Industry Experts Anywhere, Anytime
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed"
          >
            Unlock your potential with over 10,000 online video courses in web development, design, marketing, and more.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/courses"
                className="block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-md text-center transition duration-200 shadow-lg"
              >
                Browse Courses
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/about"
                className="block bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold px-8 py-3.5 rounded-md text-center transition duration-200"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-white/20 grid grid-cols-3 gap-6 text-center sm:text-left"
          >
            <motion.div whileHover={{ y: -3 }}>
              <p className="text-2xl sm:text-3xl font-bold">10k+</p>
              <p className="text-xs sm:text-sm text-gray-300">Students</p>
            </motion.div>
            <motion.div whileHover={{ y: -3 }}>
              <p className="text-2xl sm:text-3xl font-bold">250+</p>
              <p className="text-xs sm:text-sm text-gray-300">Courses</p>
            </motion.div>
            <motion.div whileHover={{ y: -3 }}>
              <p className="text-2xl sm:text-3xl font-bold">4.9★</p>
              <p className="text-xs sm:text-sm text-gray-300">Top Rating</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}