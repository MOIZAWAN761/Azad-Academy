import React, { useState } from "react";
import Button from "../../ui/Button"; // import your reusable button

const CourseCard = ({ image, title, instructor, duration, timing }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full h-80 perspective cursor-pointer ">
      {/* Flipper container */}
      <div
        className={`relative w-full h-full  transition-transform duration-700 transform preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT SIDE */}
        <div className="absolute w-full h-full backface-hidden bg-custom-card shadow-xl rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <img src={image} alt={title} className="w-full h-40 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-bold text-custom-theme">{title}</h3>
              <p className="text-custom-lighter">Instructor: {instructor}</p>
            </div>
          </div>
          <div className="pb-5 text-center flex justify-center">
            <Button
              variant="primary"
              text="View Details"
              onClick={() => setIsFlipped(true)}
            />
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-custom-primary text-white rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-semibold mb-3">{title}</h3>
            <p className="mb-2 text-lg">
              <span className="font-semibold">Duration:</span> {duration}
            </p>
            <p className="mb-2 text-lg">
              <span className="font-semibold">Timing:</span> {timing}
            </p>
          </div>
          <div className="text-center">
            <Button
              variant="secondary"
              text="Back"
              onClick={() => setIsFlipped(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
