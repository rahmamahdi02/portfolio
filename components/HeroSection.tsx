"use client";
import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-scroll/modules";

const BouncingBall = ({ shouldAnimate }) => {
  return (
    <div className="flex justify-center items-center w-full h-96">
      <motion.div
        className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-2xl"
        style={{ 
          background: "linear-gradient(135deg, #F97316 0%, #FBBF24 100%)",
          boxShadow: "0 20px 60px rgba(249, 115, 22, 0.4)"
        }}
        initial={{ y: 0, x: 0, rotate: 0, scale: 1 }}
        animate={shouldAnimate ? {
          y: [-30, -120, -30, 0, 0, 0], // bounce up and down then settle
          x: [0, -60, -60, -60, 0, 0], // move left during bounce then return to center
          rotate: [0, -180, -360, -540, -720, -900], // continuous rolling motion
          scale: [1, 0.9, 1.1, 1, 1, 1], // squash and stretch during bounce
        } : { y: 0, x: 0, rotate: 0, scale: 1 }}
        transition={{
          duration: 3, // longer duration for the full sequence
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.2, 0.4, 0.6, 0.8, 1] // timing for each phase
        }}
      />
    </div>
  );
};

const HeroSection = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { 
    threshold: 0.3, // trigger when 30% of the section is visible
    once: false // allow re-triggering when scrolling back
  });

  // Trigger animation when section comes into view
  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      // Reset animation state after animation completes
      const timer = setTimeout(() => {
        setHasAnimated(false);
      }, 1500); // slightly longer than animation duration
      
      return () => clearTimeout(timer);
    }
  }, [isInView, hasAnimated]);

  return (
    <section id="home" ref={ref}>
      <div className="flex flex-col text-center items-center justify-center animate-fadeIn animation-delay-2 my-10 py-16 sm:py-32 md:py-48 md:flex-row md:space-x-4 md:text-left">
        <div className="md:mt-2 md:w-1/2 flex items-center justify-center">
          <BouncingBall shouldAnimate={hasAnimated} />
        </div>
        <div className="md:mt-2 md:w-1/2">
          <motion.h1 
            className="text-4xl font-bold mt-6 md:mt-0 md:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hi, I&apos;m Rahma!
          </motion.h1>
          <motion.p 
            className="font-semibold text-yellow-300 dark:text-yellow-300 mt-4 mb-6 md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Based in San Francisco Bay Area
          </motion.p>
          <motion.p 
            className="text-lg mt-4 mb-6 md:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            I&apos;m a Full-Stack <span className="font-semibold text-yellow-500 dark:text-yellow-500">
            Software Developer{" "}
            </span>
            with 3+ years experience in production ready software, debugging complex codebases, toolchain migration, and UI frameworks.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <a
              href="/MahdiRahma_Resume.pdf"
              target="_blank"
              className="text-neutral-50 dark:text-stone-900 font-semibold px-6 py-3 mr-2 bg-yellow-500 dark:bg-yellow-500 rounded shadow hover:bg-yellow-900 dark:hover:bg-yellow-300 transition-colors duration-200"
            >
              Resume
            </a>
            <Link
              to="projects"
              className="text-neutral-50 dark:text-stone-900 font-semibold px-6 py-3 bg-yellow-500 dark:bg-yellow-500 rounded shadow cursor-pointer hover:bg-yellow-900 dark:hover:bg-yellow-300 transition-colors duration-200"
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
            >
              Projects
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;