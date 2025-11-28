import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { skills } from "../../assets/skills/skills";
import Button from "../ui/Button"; // import your reusable button

function HeroContent() {
  return (
    <div className="space-y-8 z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
      >
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Learn Smart.
          <br />
          <span className="text-custom-primary">Learn Fast.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl">
          Join Azad Academy and start your journey with high-quality courses,
          real-world projects, and expert guidance in graphic design,
          photography, and video editing.
        </p>
      </motion.div>

      {/* Skills */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="flex flex-wrap gap-6 py-4"
      >
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div
              key={index}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border hover:shadow-lg transition-all duration-300
                ${
                  skill.color === "primary"
                    ? "bg-custom-primary/10 border-custom-primary hover:bg-custom-primary"
                    : ""
                }
                ${
                  skill.color === "secondary"
                    ? "bg-custom-secondary/20 border-custom-secondary hover:bg-custom-secondary"
                    : ""
                }
              `}
            >
              <Icon
                className={`w-6 h-6 ${
                  skill.color === "primary"
                    ? "text-custom-primary"
                    : "text-custom-secondary"
                }`}
              />
              <span className="text-white font-medium">{skill.name}</span>
            </div>
          );
        })}
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="flex flex-wrap gap-4"
      >
        <Button variant="primary" text="Start Learning">
          <ArrowRight className="w-5 h-5" />
        </Button>

        <Button
          variant="secondary"
          text="View Courses"
          onClick={() => {
            const CourseSection = document.getElementById("CourseSection");
            CourseSection?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </motion.div>
    </div>
  );
}

export default HeroContent;
