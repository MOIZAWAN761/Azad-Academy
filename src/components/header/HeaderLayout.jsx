import React, { useState } from "react";
import Logo from "./Logo";
import Navbar from "./Navbar";
import Scroll from "../../utils/scrollUtils";

const HeaderLayout = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-custom-theme text-custom-text shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <Logo />

        {/* Desktop Navbar */}
        <div className="hidden md:flex space-x-6">
          <Navbar />
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-custom-theme/95 backdrop-blur-md text-custom-text px-6 py-4 space-y-3 shadow-lg transform transition-transform duration-300 origin-top ${
          openMenu
            ? "scale-y-100 opacity-100"
            : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <a
          href="#home"
          className="block text-lg font-medium hover:text-custom-primary transition"
          onClick={() => {
            Scroll.toTop();
            setOpenMenu(false);
          }}
        >
          Home
        </a>
        <a
          href="#about"
          className="block text-lg font-medium hover:text-custom-primary transition"
          onClick={() => {
            Scroll.toAbout();
            setOpenMenu(false);
          }}
        >
          About
        </a>
        <a
          href="#courses"
          className="block text-lg font-medium hover:text-custom-primary transition"
          onClick={() => {
            Scroll.toCourses();
            setOpenMenu(false);
          }}
        >
          Courses
        </a>
        <a
          href="#contact"
          className="block text-lg font-medium hover:text-custom-primary transition"
          onClick={() => {
            Scroll.toContact();
            setOpenMenu(false);
          }}
        >
          Contact
        </a>
      </div>
    </header>
  );
};

export default HeaderLayout;
