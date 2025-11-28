import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

import LearnCard from "./LearnCard";
import learnData from "../../assets/learn/LearnData";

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
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

const LearnSection = () => {
  return (
    <section className="py-20 px-6 bg-custom-theme" id="LearnSection">
      {/* Section Header */}
      <motion.div
        className="max-w-7xl mx-auto text-center mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={fadeUp}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-custom-primary">
          <span className="text-custom-theme">What You Will</span> Learn
        </h2>
        <p className="text-custom-lighter max-w-2xl mx-auto">
          Transform your creativity into professional skills with hands-on
          courses in video editing, photography, and graphic design.
        </p>
      </motion.div>

      {/* Swiper */}
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {learnData.map((item, i) => (
          <SwiperSlide key={item.id}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              custom={i}
              variants={cardVariants}
            >
              <LearnCard {...item} />
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default LearnSection;
