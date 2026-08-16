import { motion } from "framer-motion";

export default function StatsCounter() {
  const stats = [
    {
      id: "01",
      number: "1,478",
      label: "Successfully Trained",
      subtext: "Enrolled Learners",
      icon: "🎓",
    },
    {
      id: "02",
      number: "1,731",
      label: "Successfully Trained",
      subtext: "Enrolled Learners",
      icon: "🚀",
    },
    {
      id: "03",
      number: "280",
      label: "Successfully Trained",
      subtext: "Enrolled Learners",
      icon: "🏆",
    },
    {
      id: "04",
      number: "1,045",
      label: "Successfully Trained",
      subtext: "Enrolled Learners",
      icon: "🌟",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
      {/* Subtle Background Pattern / Gradient Accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 opacity-90" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center shadow-lg transition-all duration-300"
            >
              <span className="text-4xl mb-4 p-3 bg-white/10 rounded-2xl">
                {stat.icon}
              </span>

              <h3 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
                {stat.number}
              </h3>

              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                {stat.label}
              </p>

              <p className="text-xs text-blue-200 mt-1 font-medium">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}