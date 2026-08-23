import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Decorative Visual / Media Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                alt="Students studying together"
                className="w-full h-[420px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            </div>

            {/* Support Badge Overlay */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="absolute -bottom-6 -right-2 sm:right-6 z-20 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 max-w-xs"
            >
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl shrink-0">
                🎧
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                  Get Support
                </span>
                <a
                  href="mailto:support@react.com"
                  className="text-sm font-bold text-gray-900 hover:text-blue-600 transition duration-150"
                >
                  support@react.com
                </a>
              </div>
            </motion.div>

            {/* Background Decorative Accent */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-100 rounded-3xl -z-10 transform -rotate-6" />
          </motion.div>

          {/* Right Column - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col items-start"
          >
            <motion.span
              variants={itemVariants}
              className="text-blue-600 font-bold text-sm uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full mb-3"
            >
              Welcome to
            </motion.span>

            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6"
            >
              Eschooling LMS Platform
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg font-medium text-gray-700 leading-relaxed mb-4"
            >
              Education is both the act of teaching knowledge to others and the
              act of receiving knowledge from someone else.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 leading-relaxed mb-8"
            >
              Education also refers to the knowledge received through schooling
              instruction and to the institution of teaching as a whole. The main
              purpose of education is the integral development of a person.
            </motion.p>

            {/* Action Bar */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 w-full pt-2"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/about"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition duration-200 shadow-md shadow-blue-600/20"
                >
                  Read More
                </Link>
              </motion.div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">Have questions?</span>
                <Link
                  to="/contact"
                  className="font-bold text-blue-600 hover:underline"
                >
                  Get Free Guide →
                </Link>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}