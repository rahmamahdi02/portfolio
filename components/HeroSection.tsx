"use client";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll/modules";

const blobVariants = {
  animate: {
    d: [
      "M42.7,-53.2C55.3,-44.8,60.8,-25.5,61.3,-5.3C61.8,14.8,57.2,35.1,44.6,44.8C32,54.6,11.5,53.8,-7.1,57.1C-25.7,60.5,-51.3,67,-61.1,57.3C-70.9,47.6,-64.9,21.7,-57.5,1.8C-50.1,-18.2,-41.4,-36.3,-29.7,-45.1C-18,-53.9,-3.1,-53.5,14.1,-57.1C31.3,-60.7,49.9,-68.5,42.7,-53.2Z",
      "M44.2,-51.1C57,-42.2,61.8,-21.1,61.6,-0.4C61.4,20.3,56.2,40.7,43.5,51.3C30.8,61.9,10.4,62.7,-8.7,64.7C-27.7,66.6,-55.5,69.6,-63.8,57.2C-72,44.7,-60.7,16.7,-52.7,-6.2C-44.6,-29.1,-39.8,-46.1,-29.7,-55.1C-19.6,-64.2,-3.1,-65.4,14.1,-65.8C31.3,-66.2,44.3,-66.1,44.2,-51.1Z",
      "M42.7,-53.2C55.3,-44.8,60.8,-25.5,61.3,-5.3C61.8,14.8,57.2,35.1,44.6,44.8C32,54.6,11.5,53.8,-7.1,57.1C-25.7,60.5,-51.3,67,-61.1,57.3C-70.9,47.6,-64.9,21.7,-57.5,1.8C-50.1,-18.2,-41.4,-36.3,-29.7,-45.1C-18,-53.9,-3.1,-53.5,14.1,-57.1C31.3,-60.7,49.9,-68.5,42.7,-53.2Z"
    ],
    fill: [
      "#FBBF24", // yellow
      "#F97316", // orange
      "#3B82F6", // blue
      "#EC4899"  // pink
    ],
    transition: {
      duration: 6, // faster animation
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const HeroSection = () => {
  return (
    <section id="home">
      <div className="flex flex-col text-center items-center justify-center animate-fadeIn animation-delay-2 my-10 py-16 sm:py-32 md:py-48 md:flex-row md:space-x-4 md:text-left">
        <div className="md:mt-2 md:w-1/2 flex items-center justify-center">
          {/* Animated morphing color-shifting blob */}
          <svg viewBox="0 0 200 200" className="w-96 h-96">
            <motion.path
              d="M42.7,-53.2C55.3,-44.8,60.8,-25.5,61.3,-5.3C61.8,14.8,57.2,35.1,44.6,44.8C32,54.6,11.5,53.8,-7.1,57.1C-25.7,60.5,-51.3,67,-61.1,57.3C-70.9,47.6,-64.9,21.7,-57.5,1.8C-50.1,-18.2,-41.4,-36.3,-29.7,-45.1C-18,-53.9,-3.1,-53.5,14.1,-57.1C31.3,-60.7,49.9,-68.5,42.7,-53.2Z"
              variants={blobVariants}
              animate="animate"
              transform="translate(100 100)"
            />
          </svg>
        </div>
        <div className="md:mt-2 md:w-3/5">
          <h1 className="text-4xl font-bold mt-6 md:mt-0 md:text-7xl"> Hi, I&apos;m Rahma!</h1>
          <p className="font-semibold text-yellow-300 dark:text-yellow-300 mt-4 mb-6 md:text-2xl">Based in San Francisco Bay Area</p>
          <p className="text-lg mt-4 mb-6 md:text-2xl">
            I&apos;m a Full-Stack <span className="font-semibold text-yellow-500 dark:text-yellow-500">
            Software Developer{" "}
            </span>
            with 3+ years experience in production ready software, debugging complex codebases, toolchain migration, and UI frameworks.
          </p>
          <a
            href="/MahdiRahma_Resume.pdf"
            target="_blank"
            className="text-neutral-50 dark:text-stone-900 font-semibold px-6 py-3 mr-2 bg-yellow-500 dark:bg-yellow-500 rounded shadow hover:bg-yellow-900 dark:hover:bg-yellow-300"
          >
            Resume
          </a>
          <Link
            to="projects"
            className="text-neutral-50 dark:text-stone-900 font-semibold px-6 py-3 bg-yellow-500 dark:bg-yellow-500 rounded shadow cursor-pointer hover:bg-yellow-900 dark:hover:bg-yellow-300"
            activeClass="active"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
          >
            Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

