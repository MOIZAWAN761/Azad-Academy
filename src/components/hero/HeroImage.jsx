import React from "react";
import AzadAcademy from "../../assets/images/AzadAcademy.jpg";

function HeroImage() {
  return (
    <div className="relative z-10">
      <div className="overflow-hidden rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 border-4 border-custom-theme">
        <img
          src={AzadAcademy}
          alt="Azad Academy"
          className="w-full h-[500px] object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent"></div>
      </div>

      {/* Decorative corner accents */}
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-custom-primary rounded-2xl opacity-20 -z-10"></div>
      <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-custom-secondary rounded-2xl opacity-20 -z-10"></div>
    </div>
  );
}

export default HeroImage;
