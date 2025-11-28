import React from "react";
import { motion } from "framer-motion";

const LearnCard = ({ title, description, image, video, icon, color }) => {
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden shadow-lg w-80 sm:w-130 sm:h-110  mx-auto"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* Background Image or Video */}
      {video ? (
        <video
          className="absolute inset-0 w-full h-full object-cover brightness-50"
          src={video}
          autoPlay
          loop
          muted
        />
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center filter brightness-50"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-16">
        <div
          className={`text-4xl p-5 rounded-full mb-4 ${color} backdrop-blur-md`}
        >
          <i className={icon}></i>
        </div>
        <h3 className="text-2xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-custom-light text-sm">{description}</p>
      </div>
    </motion.div>
  );
};

export default LearnCard;
