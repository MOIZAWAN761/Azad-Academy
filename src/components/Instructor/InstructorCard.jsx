import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
const InstructorCard = ({
  name,
  title,
  subTitle,
  image,
  bio,
  tags,
  buttonPrimary,
  buttonSecondary,
}) => {
  return (
    <div className="grid md:grid-cols-2 items-center gap-20 w-full max-w-6xl mx-auto py-16 px-4 hover:scale-110">
      {/* Left: Image with glowing ring */}
      <div className="flex justify-center md:justify-end relative group">
        {/* Glowing ring */}
        <motion.div
          className="absolute rounded-full border-4 border-custom-primary/50 blur-2xl"
          style={{ width: 280, height: 280 }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }} // slower rotation
        />

        {/* Image container with hover scale */}
        <motion.div
          className="relative rounded-full overflow-hidden w-64 md:w-80 h-64 md:h-80 border-4 border-white/10 shadow-2xl transition-shadow duration-300"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(36, 114, 179, 0.5)",
          }} // subtle glow on hover
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-full p-1"
          />
        </motion.div>
      </div>

      {/* Right: Info */}
      <div className="flex flex-col justify-center space-y-6">
        <h3 className="text-4xl md:text-5xl font-bold text-custom-theme mb-2">
          {name}
        </h3>
        <p className="text-custom-primary font-medium mb-1">{title}</p>
        {subTitle && (
          <p className="text-custom-light text-base opacity-80 mb-2">
            {subTitle}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags?.map((tag, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-full text-sm font-medium bg-custom-primary text-custom-text shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bio */}
        <p className="text-custom-light text-lg leading-relaxed opacity-90">
          {bio}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 flex-wrap">
          <Button variant="primary" text={buttonPrimary} />
          <Button variant="secondary" text={buttonSecondary} />
        </div>
      </div>
    </div>
  );
};

export default InstructorCard;
