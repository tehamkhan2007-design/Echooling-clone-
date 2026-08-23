import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <span className="text-blue-600 font-bold text-sm uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-4">
            Contact Us
          </h1>
          <p className="text-gray-600 mt-3">
            Have questions about enrollment or courses? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form className="space-y-6 bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                required
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                required
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="jane@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
              <textarea
                rows={5}
                required
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="How can we assist you?"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition duration-200"
            >
              Send Message
            </motion.button>
          </form>

          {/* Contact Details Card */}
          <div className="space-y-8 bg-blue-600 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-200 font-bold block mb-1">
                    Phone
                  </span>
                  <p className="text-lg font-semibold">+(402) 762 441 83</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-200 font-bold block mb-1">
                    Email
                  </span>
                  <p className="text-lg font-semibold">info@eschooling.com</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-200 font-bold block mb-1">
                    Campus Address
                  </span>
                  <p className="text-lg font-semibold">
                    123 Innovation Way, Tech Campus Suite 400
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-blue-500/50">
              <p className="text-xs text-blue-200">
                Support Available Monday - Friday, 9am - 5pm EST
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}