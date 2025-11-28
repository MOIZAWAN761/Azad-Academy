


import React from "react";
import { Star, Target, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
};

const AboutIntro = () => {
  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8 bg-custom-theme"
      id="AboutSection"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }} // repeat animation each time in view
          variants={fadeUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-custom-theme mb-4">
            About <span className="text-custom-primary">Azad Academy</span>
          </h2>
          <p className="text-custom-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Transforming passionate learners into industry-ready professionals
            through practical skills, hands-on projects, and expert guidance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Who We Are */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={fadeUp}
          >
            <h3 className="text-3xl font-bold text-custom-theme">Who We Are</h3>
            <p className="text-custom-light text-lg leading-relaxed">
              Azad Academy is a premier creative institute focused on empowering
              students with real-world skills in graphic design, photography,
              and video editing. We believe in learning by creating, not just
              reading.
            </p>
            <p className="text-custom-light text-lg leading-relaxed">
              Our programs are project-based, ensuring students build a strong
              portfolio that opens doors to careers and opportunities in the
              creative industry.
            </p>
          </motion.div>

          {/* Purpose & Goals */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={fadeUp}
          >
            <h3 className="text-3xl font-bold text-custom-theme">
              Our Mission & Goals
            </h3>
            <p className="text-custom-light text-lg leading-relaxed">
              Our mission is to bridge the gap between learning and employment.
              We equip students with industry-relevant skills that allow them to
              thrive professionally.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: Star,
                  title: "100%",
                  text: "Practical Training",
                  color: "text-custom-primary",
                },
                {
                  icon: Target,
                  title: "Real",
                  text: "World Projects",
                  color: "text-custom-secondary",
                },
                {
                  icon: Lightbulb,
                  title: "Innovative",
                  text: "Creative & Industry-Relevant Programs",
                  color: "text-yellow-400",
                  span: true,
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className={`bg-custom-card p-6 rounded-xl flex flex-col items-center text-center hover:shadow-lg transition-shadow ${
                    item.span ? "sm:col-span-2" : ""
                  }`}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                  variants={cardVariants}
                >
                  <item.icon className={`w-10 h-10 ${item.color} mb-3`} />
                  <h4 className={`text-3xl font-bold ${item.color} mb-1`}>
                    {item.title}
                  </h4>
                  <p className="text-custom-lighter font-medium">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
