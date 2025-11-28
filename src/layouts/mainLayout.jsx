// src/layouts/MainLayout.jsx
import React from "react";
import HeaderLayout from "../components/header/HeaderLayout";
import Footer from "../components/footer/footer";


const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-custom-theme text-custom-text">
      {/* Header */}
      <HeaderLayout />

      {/* Main Content */}
      <main className="grow pt-20">
        {children}
      </main>

      <Footer/>

    
     
    </div>
  );
};

export default MainLayout;
