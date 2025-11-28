import React from "react";
import { motion } from "framer-motion";
import ContactCard from "./ContactCard";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
};

const GetInTouchSection = () => {
  return (
    <section
      className="py-20 px-6 bg-custom-theme shadow-lg"
      id="ContactSection"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          className="text-4xl font-bold text-custom-primary text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={fadeUp}
        >
          Get In <span className="text-custom-theme">Touch</span>
        </motion.h2>

        {/* GRID (Map Left, Card Right) */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE — MAP */}
          <motion.div
            className="w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={cardVariants}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3294.95374646019!2d73.1885441745651!3d34.326197303217214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38de3d6d8c0b4603%3A0x96888e345ffd2b82!2sRoyal%20College%20of%20Sciences%20Mansehra!5e0!3m2!1sen!2s!4v1764317074390!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          {/* RIGHT SIDE — CONTACT CARD */}
          <motion.div
            className="flex justify-center md:justify-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={cardVariants}
          >
            <ContactCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouchSection;
