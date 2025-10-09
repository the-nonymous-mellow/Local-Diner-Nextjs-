"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      className="w-full py-20 px-6 text-center text-white"
      style={{ background: "linear-gradient(to right, #F57C00, #E65100)" }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          Our Story
        </motion.h2>

        <motion.p
          className="text-lg sm:text-xl mb-8 leading-relaxed"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          For over 30 years, Local Diner has been serving the community with
          hearty, homestyle meals made from the freshest ingredients. What
          started as a small family business has grown into the neighborhood&apos;s
          favorite gathering place, where friends become family and every meal
          is prepared with love.
        </motion.p>

        <motion.a
          href="/about"
          className="bg-white text-orange-600 font-semibold py-3 px-6 rounded-md hover:bg-gray-100 transition-colors"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          Learn More About Us
        </motion.a>
      </div>
    </section>
  );
}
