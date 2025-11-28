// src/components/students/StudentFeedbackCard.jsx
import React, { useState, useEffect, useRef } from "react";
import students from "../../assets/feedback/feedback";

const StudentFeedbackCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const timeoutRef = useRef(null);

  const currentStudent = students[currentIndex];

  // Typewriter effect
  useEffect(() => {
    setDisplayText("");
    setIsTyping(true);

    let i = 0;
    const text = currentStudent.feedback;

    const typeCharacter = () => {
      if (i < text.length) {
        setDisplayText((prev) => prev + text[i]);
        i++;
        timeoutRef.current = setTimeout(typeCharacter, 50);
      } else {
        setIsTyping(false);
      }
    };

    timeoutRef.current = setTimeout(typeCharacter, 500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentStudent]);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % students.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const goToStudent = (index) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setCurrentIndex(index);
  };

  return (
    <div className="max-w-md mx-auto bg-custom-card rounded-2xl shadow-xl p-8 text-center relative overflow-hidden">
      {/* Top line using primary color */}
      <div className="absolute top-0 left-0 w-full h-1 bg-custom-primary"></div>

      {/* Student Image */}
      <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-custom-primary shadow-lg mb-4 relative">
        <img
          src={currentStudent.image}
          alt={currentStudent.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />

        {/* Glow effect using your secondary color */}
        <div className="absolute inset-0 rounded-full border-2 border-custom-secondary/40 animate-pulse"></div>
      </div>

      {/* Student Info */}
      <h3 className="text-2xl font-bold text-custom-primary mb-1">
        {currentStudent.name}
      </h3>
      <p className="text-custom-secondary italic mb-6">
        {currentStudent.category}
      </p>

      {/* Feedback typing */}
      <div className="min-h-[120px] flex items-center justify-center">
        <div className="text-custom-theme text-lg font-medium leading-relaxed font-serif">
          <p>
            "{displayText}"
            {isTyping && (
              <span className="ml-1 inline-block w-2 h-5 bg-custom-primary animate-pulse"></span>
            )}
          </p>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {students.map((_, index) => (
          <button
            key={index}
            onClick={() => goToStudent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-custom-primary scale-125"
                : "bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-full text-custom-theme rounded-full h-1 mt-4">
        <div
          className="bg-custom-primary h-1 rounded-full transition-all duration-700"
          style={{
            width: `${(currentIndex / (students.length - 1)) * 100}%`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default StudentFeedbackCard;
