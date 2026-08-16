import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CampusLife() {
  const features = [
    {
      id: "01",
      title: "Do More, Stress Less",
      description:
        "Discover student wellness programs, balanced study schedules, and active peer communities designed to help you thrive effortlessly.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop",
      link: "/campus-life/wellness",
    },
    {
      id: "02",
      title: "The Business Intelligence",
      description:
        "Gain real-world leadership insights, analytical problem-solving skills, and executive strategy through hands-on industry workshops.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
      link: "/campus-life/business-intelligence",
    },
    {
      id: "03",
      title: "System Administration",
      description:
        "Explore modern cloud networking, IT infrastructure management, and enterprise cybersecurity in specialized digital labs.",
      image:
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
      link: "/campus-life/system-admin",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Student Experience
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
              Campus Life
            </h2>
          </div>

          <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
            <Link
              to="/campus-life"
              className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700 transition duration-150"
            >
              <span>More about Campus Life</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Image Grid Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Container with Zoom Effect */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-xs font-extrabold text-gray-800 px-3 py-1 rounded-full shadow-xs">
                    {item.id}
                  </span>
                </div>

                {/* Text Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-6 pb-6 pt-0">
                <Link
                  to={item.link}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-200"
                >
                  Learn More{" "}
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}