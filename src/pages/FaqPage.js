import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    category: "General",
    question: "What is Echooling and how does it work?",
    answer:
      "Echooling is an online learning platform offering industry-aligned bootcamps and specialized skill courses. Students learn through structured video lessons, hands-on projects, and direct mentor code reviews.",
  },
  {
    category: "General",
    question: "Are the courses self-paced or live?",
    answer:
      "We offer both! Most courses feature self-paced video modules accompanied by weekly live Q&A sessions and group workshops with active instructors.",
  },
  {
    category: "Courses & Enrollment",
    question: "Do I receive a certificate upon completion?",
    answer:
      "Yes. Once you pass all required project assessments and final capstones, you will receive a verified shareable certificate of completion.",
  },
  {
    category: "Courses & Enrollment",
    question: "Can I take more than one course at a time?",
    answer:
      "Yes, but we recommend dedicating 10–15 hours per week per course to ensure you get the best hands-on practice without burnout.",
  },
  {
    category: "Billing & Refunds",
    question: "What payment methods are supported?",
    answer:
      "We accept all major credit/debit cards (Visa, Mastercard, American Express), PayPal, and structured monthly installment payment options.",
  },
  {
    category: "Billing & Refunds",
    question: "Is there a refund policy?",
    answer:
      "Yes, we offer a 14-day money-back guarantee for all individual course enrollments if you've completed less than 20% of the curriculum.",
  },
];

const categories = ["All", "General", "Courses & Enrollment", "Billing & Refunds"];

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = faqData.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-6 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-blue-600 font-bold text-sm uppercase tracking-wider bg-blue-100/60 px-3 py-1 rounded-full">
            Help Center
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 mt-3">
            Find quick answers to common questions about our courses, billing, and learning experience.
          </p>

          {/* Search Bar */}
          <div className="mt-6 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or keywords..."
              className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-3.5 pl-12 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <span className="absolute left-4 top-3.5 text-gray-400 text-lg">🔍</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full text-left p-6 font-bold text-gray-900 flex justify-between items-center hover:bg-gray-50 transition"
                  >
                    <span className="pr-4">{faq.question}</span>
                    <span className="text-blue-600 text-xl font-mono">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-gray-500 bg-white rounded-2xl border border-gray-200">
              No questions found matching your search.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}