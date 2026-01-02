import { motion } from "framer-motion";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function Contact() {
  return (
    <section className="py-24 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            Contact Me
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Let’s connect and build something great together 🚀
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <EnvelopeIcon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
              <span className="text-gray-700 dark:text-gray-300">
                nareshnarendran597@gmail.com    
              </span>
            </div>

            <div className="flex items-center gap-4">
              <PhoneIcon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
              <span className="text-gray-700 dark:text-gray-300">
                +91 9884424377
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MapPinIcon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
              <span className="text-gray-700 dark:text-gray-300">
                India
              </span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-6"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg border dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-200 outline-none"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg border dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-200 outline-none"
              required
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg border dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-200 outline-none resize-none"
              required
            />

            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:opacity-90 dark:bg-white dark:text-black transition"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

