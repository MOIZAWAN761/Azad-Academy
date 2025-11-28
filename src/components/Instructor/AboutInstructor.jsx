import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import instructors from "../../assets/instructors/instructors";
import InstructorCard from "./InstructorCard";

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

const Instructors = () => {
  return (
    <section className="py-20 px-6 bg-custom-theme" id="InstructorsSection">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={fadeUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-custom-theme mb-4">
            Meet Our <span className="text-custom-primary">Instructors</span>
          </h2>
          <p className="text-custom-lighter max-w-2xl mx-auto text-lg">
            Learn from industry experts in video editing, graphic design, and
            photography with years of experience and hands-on projects.
          </p>
        </motion.div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              renderBullet: function (index, className) {
                return `<span class="${className} instructor-bullet-custom"></span>`;
              },
            }}
            speed={800}
            grabCursor={true}
            className="instructor-swiper"
          >
            {instructors.map((instructor, i) => (
              <SwiperSlide key={instructor.id}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                  custom={i}
                  variants={cardVariants}
                  className="pb-12"
                >
                  <InstructorCard {...instructor} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Add custom styles to your global CSS or component CSS */}
      <style jsx global>{`
        .instructor-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: bg-custom-secondary;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          opacity: 0.7;
          margin: 0 6px !important;
        }

        .instructor-swiper .swiper-pagination-bullet:hover {
          background: bg-custom-primary/90;
          transform: scale(1.2);
        }

        .instructor-swiper .swiper-pagination-bullet-active {
          background: bg-custom-primary;
          opacity: 1;
          transform: scale(1.2);
          width: 32px;
          border-radius: 8px;
        }

        .instructor-swiper .swiper-pagination {
          position: relative;
          margin-top: 2rem;
        }
      `}</style>
    </section>
  );
};

export default Instructors;
