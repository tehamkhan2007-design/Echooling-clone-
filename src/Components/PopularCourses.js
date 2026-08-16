import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function PopularCourses() {
  const courses = [
    {
      id: "01",
      category: "UX Design",
      title: "Dave conservatoire is the Entirely free online",
      lessons: "5 Lessons",
      students: "56 Students",
      price: "$72.00",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=800&auto=format&fit=crop",
      link: "/courses/dave-conservatoire",
    },
    {
      id: "02",
      category: "Business",
      title: "Strategy law and Organization foundation",
      lessons: "4 Lessons",
      students: "77 Students",
      price: "$68.00",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      link: "/courses/strategy-law",
    },
    {
      id: "03",
      category: "Data Science",
      title: "Python for Data Science & Machine Learning",
      lessons: "4 Lessons",
      students: "77 Students",
      price: "$68.00",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
      link: "/courses/python-data-science",
    },
    {
      id: "04",
      category: "Web Dev",
      title: "The Complete Web Development Bootcamp",
      lessons: "4 Lessons",
      students: "77 Students",
      price: "$68.00",
      rating: "5.0",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
      link: "/courses/web-development-bootcamp",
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Explore Programs
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
              Popular Courses
            </h2>
          </div>

          <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700 transition duration-150"
            >
              <span>View All Courses</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {courses.map((course) => (
            <motion.div
              key={course.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image & Category Overlay */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {course.category}
                  </span>
                  <span className="absolute bottom-3 right-4 bg-white/90 backdrop-blur-md text-xs font-extrabold text-gray-800 px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                    ⭐ {course.rating}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta stats */}
                  <div className="flex items-center justify-between text-xs text-gray-500 font-medium mb-3">
                    <span className="flex items-center gap-1">
                      📚 {course.lessons}
                    </span>
                    <span className="flex items-center gap-1">
                      👥 {course.students}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2 mb-4">
                    <Link to={course.link}>{course.title}</Link>
                  </h3>
                </div>
              </div>

              {/* Price & Action */}
              <div className="px-6 pb-6 pt-4 border-t border-gray-200/60 flex items-center justify-between">
                <span className="text-xl font-extrabold text-blue-600">
                  {course.price}
                </span>
                <Link
                  to={course.link}
                  className="text-sm font-bold text-gray-900 group-hover:text-blue-600 flex items-center gap-1 transition-colors duration-200"
                >
                  Enroll <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}