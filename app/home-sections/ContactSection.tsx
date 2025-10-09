"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

export default function ContactSection() {
  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto md:flex md:gap-8 items-stretch">

        {/* Left Side */}
        <motion.div
          className="md:w-1/2 mb-12 md:mb-0 bg-white rounded-lg shadow-lg p-8 flex flex-col justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={leftVariants}
        >
          <h2 className="text-4xl font-bold mb-6">Visit Us Today</h2>

          <div className="flex items-start mb-4">
            <MapPin className="text-orange-500 mr-4 mt-1" />
            <div>
              <p className="font-semibold">Address</p>
              <p>123 Main Street, Johannesburg, South Africa</p>
            </div>
          </div>

          <div className="flex items-start mb-4">
            <Clock className="text-orange-500 mr-4 mt-1" />
            <div>
              <p className="font-semibold">Opening Hours</p>
              <p>Mon - Fri: 08:00 - 20:00</p>
            </div>
          </div>

          <div className="flex items-start">
            <Phone className="text-orange-500 mr-4 mt-1" />
            <div>
              <p className="font-semibold">Phone</p>
              <p>+27 11 123 4567</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="md:w-1/2 bg-white rounded-lg shadow-lg h-[auto] flex items-center justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={rightVariants}
        >
          <iframe
            title="Local Diner Map"
            className="w-full h-full rounded-lg"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.123456!2d28.047305!3d-26.204103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9508ab1a23b3c9%3A0xabcdef1234567890!2s123%20Main%20Street%2C%20Johannesburg%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
