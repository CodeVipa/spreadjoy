"use client";

import HeroBanner from "./components/HeroBanner/page";
import ProjectCard from "./components/projectCard/page";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="mt-2 bg-gradient-to-r from-green-800 to-gray-500 w-full h-full rounded-tl-4xl rounded-tr-4xl relative overflow-hidden">
        <div className="relative w-full h-[520px] flex flex-col md:flex-row items-center justify-center p-12">
          {/* Left Hero Banner */}
          <div className="w-full md:w-1/2 flex items-center justify-center rounded-lg mb-8 md:mb-0">
            <HeroBanner
              title="Making a Difference Together"
              subtitle="Support our projects and help change lives."
              ctaText="Donate Now"
              ctaLink="/join"
            />
          </div>

          {/* Circular Images + Center Text */}
          <div className="w-full md:w-1/2 relative flex justify-center items-center">
            {/* Center Text */}
            <div className="absolute z-20 text-center">
              <h1 className="text-2xl md:text-3xl font-sans text-green-400 ">
                Step Up<div>
                  <span className="text-green-300">&</span>
                  <span className="text-white">  Change</span>
                </div>
              </h1>
            </div>

            {/* Orbit Container */}
            <motion.div
              className="relative w-96 h-96" // Reduced back to original size
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            >
              {/* Top */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-12">
                <img
                  src="/images/background.png"
                  alt=""
                  className="w-40 h-40 rounded-full border-4 border-white shadow-lg"
                />
              </div>

              {/* Right */}
              <div className="absolute right-0 top-1/2 transform translate-x-12 -translate-y-1/2">
                <img
                  src="/images/kids.png"
                  alt=""
                  className="w-40 h-40 rounded-full border-4 border-white shadow-lg"
                />
              </div>

              {/* Bottom */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-12">
                <img
                  src="/images/charity.png"
                  alt=""
                  className="w-40 h-40 rounded-full border-4 border-white shadow-lg"
                />
              </div>

              {/* Left */}
              <div className="absolute left-0 top-1/2 transform -translate-x-12 -translate-y-1/2">
                <img
                  src="/images/volunter.png"
                  alt=""
                  className="w-40 h-40 rounded-full border-4 border-white shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <section className="projects-section py-20 px-6 md:px-12 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-green-800">
          Our Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-10">
          <ProjectCard
            title="Clean Water Initiative"
            description="The Clean Water Initiative focuses on providing safe and sustainable water to rural communities. By building wells, installing filtration systems, and promoting hygiene practices, we help reduce waterborne diseases and give families better health and hope for the future."
            buttonText="Learn More"
            buttonLink="/projects/water"
          />
          <ProjectCard
            title="Education for All"
            description="Education for All aims to give every child the opportunity to learn and thrive. We support schools, provide learning materials, and create programs that empower students and teachers, helping communities build a brighter future through knowledge and opportunity."
            buttonText="Get Involved"
            buttonLink="/projects/education"
          />
          <ProjectCard
            title="Healthcare Support"
            description="Healthcare Support works to improve access to essential health services in underserved communities. By providing medical supplies, supporting local clinics, and promoting health education, we help families stay healthy and build stronger, more resilient communities"
            buttonText="Support Now"
            buttonLink="/projects/healthcare"
          />
        </div>
      </section>
    </div>
  );
}