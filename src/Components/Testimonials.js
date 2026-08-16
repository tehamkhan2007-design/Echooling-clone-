import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      id: "01",
      name: "Sophia Martinez",
      role: "UX/UI Design Graduate",
      course: "User Experience Design Bootcamp",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
      text: "The hands-on projects completely changed my approach to product design. Within three months of completing the UX track, I landed my dream junior product designer role!",
    },
    {
      id: "02",
      name: "Marcus Vance",
      role: "Software Engineer",
      course: "Full-Stack Web Development",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      text: "The mentors are top-tier industry professionals. Breaking down complex data structures and backend architecture felt so seamless thanks to their step-by-step guidance.",
    },
    {
      id: "03",
      name: "Aaliyah Chen",
      role: "Data Analyst",
      course: "Python for Data Science & ML",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
      text: "Coming from a non-tech background, I was intimidated by Python. The structured learning modules and peer review system gave me the confidence to transition into tech.",
    },
    {
      id: "04",
      name: "Liam O'Connor",
      role: "Cloud Specialist",
      course: "System Administration & DevOps",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
      text: "The practical labs and simulated server environments prepared me for real-world production outages better than any theoretical degree ever could.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    exit: (dir) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.5, ease: "easeInOut" },
    }),
  };

  const activeReview = reviews[currentIndex];

  return (
    <section className="py-20 bg-white overflow-hidden relative">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-blue-600 font-bold text-sm uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Student Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
            What Our Students Say
          </h2>
          <p className="text-gray-600 mt-4 text-base">
            Discover how our courses have transformed careers and opened new opportunities for learners worldwide.
          </p>
        </div>

        {/* Sliding Testimonial Card */}
        <div className="relative min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeReview.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full bg-gray-50 border border-gray-100 rounded-3xl p-8 sm:p-12 shadow-lg relative flex flex-col justify-between"
            >
              {/* Quote Mark Decorative Graphic */}
              <span className="absolute top-6 right-8 text-7xl font-serif text-blue-100 select-none pointer-events-none">
                “
              </span>

              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6 text-amber-400 text-lg">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-lg sm:text-xl font-medium leading-relaxed italic mb-8 relative z-10">
                "{activeReview.text}"
              </p>

              {/* Student Profile Info */}
              <div className="flex items-center gap-4 border-t border-gray-200/80 pt-6">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-600 shadow-xs"
                />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">
                    {activeReview.name}
                  </h3>
                  <p className="text-sm font-semibold text-blue-600">
                    {activeReview.role}
                  </p>
                  <p className="text-xs text-gray-500 font-medium">
                    {activeReview.course}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Navigation & Indicators */}
        <div className="flex items-center justify-between mt-8">
          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-blue-600"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-gray-200 bg-white text-gray-700 font-bold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 shadow-xs flex items-center justify-center"
              aria-label="Previous review"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-gray-200 bg-white text-gray-700 font-bold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 shadow-xs flex items-center justify-center"
              aria-label="Next review"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}