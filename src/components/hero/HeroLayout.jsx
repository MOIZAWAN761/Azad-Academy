import React from "react";
import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const heroContentVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const heroImageVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

function HeroLayout() {
  return (
    <section className="relative min-h-screen bg-custom-theme flex items-center shadow-[0_10px_20px_rgba(0,0,0,0.2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Hero content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={heroContentVariants}
        >
          <HeroContent />
        </motion.div>

        {/* Right Side: Hero image */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={heroImageVariants}
        >
          <HeroImage />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroLayout;
