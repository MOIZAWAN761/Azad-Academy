import React from "react";
import { motion } from "framer-motion";
import StudentFeedbackCard from "./FeedbackCard";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
};

const StudentFeedbackSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-custom-theme overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* LEFT SIDE TEXT SECTION */}
        <motion.div
          className="space-y-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={fadeUp}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-custom-primary">
            What Our Students Say
          </h2>

          <p className="text-custom-light text-base sm:text-lg leading-relaxed">
            Our students share their real experiences and how our teaching style
            helped them grow in programming, logic building, and confidence.
          </p>

          <p className="text-custom-light text-base sm:text-lg leading-relaxed">
            Every review reflects our commitment to quality education and
            personal mentorship.
          </p>

          <p className="text-custom-light text-base sm:text-lg leading-relaxed">
            Here is what they think about us.
          </p>
        </motion.div>

        {/* RIGHT SIDE ACTUAL CARD */}
        <motion.div
          className="flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={cardVariants}
        >
          {/* Make the card fully responsive with max-width */}
          <div className="w-full max-w-[380px] sm:max-w-[420px]">
            <StudentFeedbackCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StudentFeedbackSection;
