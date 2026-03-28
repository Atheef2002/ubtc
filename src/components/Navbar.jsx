import React from "react";
import logo from "../assets/img/biglogo.png";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const menuItems = ["Home", "About", "Instructor", "Events", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm transition-all duration-300">
      {/* Expanded max-width to 1400px to comfortably fit all the new menus */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-24 flex items-center justify-between">
        {/* ─── LEFT: BRAND LOGO ─── */}
        <div className="flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
          <img
            src={logo}
            alt="UBT Campus Logo"
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* ─── CENTER: MAIN NAVIGATION ─── */}
        <div className="hidden lg:flex items-center gap-8">
          {/* 1. Home & About */}
          <a
            href="#home"
            className="relative font-heading font-semibold text-[15px] text-brand-primary group py-2"
          >
            Home
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>
          <a
            href="#about"
            className="relative font-heading font-semibold text-[15px] text-brand-primary group py-2"
          >
            About
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>

          {/* 2. Courses Dropdown */}
          <div className="relative group py-2 cursor-pointer">
            <button className="flex items-center gap-1 font-heading font-semibold text-[15px] text-brand-primary transition-colors group-hover:text-brand-secondary">
              Courses
              <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
            </button>

            {/* Dropdown Menu (Glides up and fades in) */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-white rounded-2xl shadow-xl shadow-brand-primary/10 border border-gray-100 opacity-0 invisible translate-y-4 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 before:absolute before:-top-4 before:left-0 before:w-full before:h-4">
              <div className="p-3 flex flex-col gap-1">
                <a
                  href="#bba"
                  className="px-4 py-3 rounded-xl font-body text-sm font-medium text-gray-600 hover:text-brand-primary hover:bg-gray-50 transition-colors"
                >
                  BBA Accounting & Business
                </a>
                <a
                  href="#mba"
                  className="px-4 py-3 rounded-xl font-body text-sm font-medium text-gray-600 hover:text-brand-primary hover:bg-gray-50 transition-colors"
                >
                  Master of Business Admin (MBA)
                </a>
                <a
                  href="#bsc"
                  className="px-4 py-3 rounded-xl font-body text-sm font-medium text-gray-600 hover:text-brand-primary hover:bg-gray-50 transition-colors"
                >
                  BSc Hospitality Management
                </a>
              </div>
            </div>
          </div>

          {/* 3. Instructor, Events, Contact */}
          <a
            href="#instructor"
            className="relative font-heading font-semibold text-[15px] text-brand-primary group py-2"
          >
            Instructor
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>
          <a
            href="#events"
            className="relative font-heading font-semibold text-[15px] text-brand-primary group py-2"
          >
            Events
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>
          <a
            href="#contact"
            className="relative font-heading font-semibold text-[15px] text-brand-primary group py-2"
          >
            Contact
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>
        </div>

        {/* ─── RIGHT: ACTIONS (LMS, Login, Apply Now) ─── */}
        <div className="flex items-center gap-8">
          {/* LMS Link */}
          <a
            href="#lms"
            className="relative font-heading font-bold text-sm tracking-widest uppercase text-brand-primary group transition-colors duration-300 hover:text-brand-secondary py-2"
          >
            LMS
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>

          {/* Login Link */}
          <a
            href="#login"
            className="relative font-heading font-bold text-sm tracking-widest uppercase text-brand-primary group transition-colors duration-300 hover:text-brand-secondary py-2"
          >
            Login
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-secondary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
          </a>

          {/* Apply Now Primary Button - With the amazing Red Sweep Hover */}
          <button className="relative overflow-hidden font-heading font-bold text-sm tracking-widest uppercase px-8 py-3.5 rounded-full text-white bg-brand-secondary group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-secondary/40 active:translate-y-0">
            {/* The text needs z-10 to stay above the sliding background */}
            <span className="relative z-10 transition-colors duration-300">
              Apply Now
            </span>

            {/* The sweeping dark red background (using a slightly darker red for the hover state) */}
            <div className="absolute inset-0 w-full h-full bg-[#A5191F] origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100"></div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
