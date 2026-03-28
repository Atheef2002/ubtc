import React from "react";
import logo from "../assets/img/biglogo.png";

const PreLoader = ({ isFadingOut }) => {
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-light transition-opacity duration-500 ease-in-out ${
        isFadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative w-48 sm:w-64">
        {/* Background Logo (Faded & Grayscale) */}
        <img
          src={logo}
          alt="UBT Campus Background Logo"
          className="w-full h-auto opacity-10 grayscale"
        />

        {/* Foreground Logo (Animated Top to Bottom Reveal) */}
        <img
          src={logo}
          alt="UBT Campus Logo Loading"
          className="absolute top-0 left-0 w-full h-auto animate-wipe-down"
        />
      </div>

      {/* Brand-matched loading text */}
      <div className="mt-8 font-heading font-bold text-sm tracking-[0.3em] uppercase text-brand-primary animate-pulse">
        Loading...
      </div>
    </div>
  );
};

export default PreLoader;
