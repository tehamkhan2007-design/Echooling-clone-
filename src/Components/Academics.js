import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Academics() {
  const academicPrograms = [
    {
      id: "01",
      title: "Computer Science & Tech",
      description: "Master modern software engineering, web development, AI systems, and cloud architecture.",
      icon: "💻",
      coursesCount: "48 Courses",
      link: "/courses/cs",
    },
    {
      id: "02",
      title: "Business & Management",
      description: "Learn global leadership, financial analysis, strategic marketing, and entrepreneurship.",
      icon: "📈",
      coursesCount: "35 Courses",
      link: "/courses/business",
    },
    {
      id: "03",
      title: "Arts & Digital Design",
      description: "Develop skills in UI/UX design, visual communication, 3D modeling, and creative media.",
      icon: "🎨",
      coursesCount: "29 Courses",
      link: "/courses/design",
    },
    {
      id: "04",
      title: "Data Science & Analytics",
      description: "Explore big data, machine learning models, statistical analysis, and data visualization.",
      icon: "📊",
      coursesCount: "42 Courses",
      link: "/courses/data-science",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Academics & Majors
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
              Explore Our Academic Programs & Departments
            </h2>
          </div>
          <p className="text-gray-600 max-w-md">
            Our curriculum combines theoretical knowledge with practical skills designed to help you excel in competitive global industries.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {academicPrograms.map((program) => (
            <motion.div
              key={program.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl p-3 bg-white rounded-xl shadow-xs group-hover:scale-110 transition-transform duration-300">
                    {program.icon}
                  </span>
                  <span className="text-xs font-bold text-gray-400 tracking-wider">
                    {program.id}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 mb-3">
                  {program.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {program.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {program.coursesCount}
                </span>
                <Link
                  to={program.link}
                  className="text-sm font-bold text-gray-900 group-hover:text-blue-600 flex items-center gap-1 transition-colors duration-200"
                >
                  Explore <span>→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}