// src/components/header/Logo.jsx
import React from "react";
import LogoImg from "../../assets/images/logo.jpeg";

const Logo = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div onClick={scrollToTop} className="cursor-pointer flex items-center">
      <img
        src={LogoImg}
        alt="Azad Academy Logo"
        className="h-14 w-auto md:h-16 lg:h-20"
      />
    </div>
  );
};

export default Logo;
