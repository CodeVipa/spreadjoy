"use client";

import { motion } from "framer-motion";

export default function ProjectCard({ title, description, buttonText, buttonLink }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden max-w-2xl bg-gray-200"
    >
      {/* Content */}
      <div className="p-6 flex flex-col items-center text-center">
        <h3 className="text-2xl md:text-3xl font-bold text-green-900 mb-4 font-sans">
          {title}
        </h3>
        <p className="text-gray-700 leading-relaxed mb-6">{description}</p>

        {/* Button */}
        {buttonText && buttonLink && (
          <a
            href={buttonLink}
            className="bg-green-800 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition transform hover:scale-105"
          >
            {buttonText}
          </a>
        )}
      </div>
    </motion.div>
  );
}
