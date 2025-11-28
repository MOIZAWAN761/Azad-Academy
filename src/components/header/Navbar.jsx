// src/components/header/Navbar.jsx
import React from "react";
import Scroll from "../../utils/scrollUtils";

const Navbar = () => {
  // const scrollToTop = () => {
  //   window.scrollTo({ top: 0, behavior: "smooth" });
  // };
  // const scrollToCourses = () => {
  //   const CourseSection = document.getElementById("CourseSection");
  //   CourseSection?.scrollIntoView({ behavior: "smooth" });
  // };
  // const scrollToAbout = () => {
  //   const AboutSection = document.getElementById("AboutSection");
  //   AboutSection?.scrollIntoView({ behavior: "smooth" });
  // };
  // const scrollToContact = () => {
  //   const ContactSection = document.getElementById("ContactSection");
  //   ContactSection?.scrollIntoView({ behavior: "smooth" });
  // };
  return (
    <nav>
      <ul className="flex items-center justify-center space-x-10 text-custom-theme font-medium">
        <li>
          <a href="#home" className="hover-text-custom-primary" onClick={Scroll.toTop}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="hover-text-custom-primary" onClick={Scroll.toAbout}>
            About
          </a>
        </li>
        <li>
          <a href="#courses" className="hover-text-custom-primary" onClick={Scroll.toCourses}>
            Courses
          </a>
        </li>
        <li>
          <a href="#contact" className="hover-text-custom-primary" onClick={Scroll.toContact}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
