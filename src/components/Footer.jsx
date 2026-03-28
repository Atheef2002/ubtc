import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ChevronRight } from "lucide-react";
import { IoLogoFacebook, IoLogoYoutube } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import logo from "../assets/img/biglogo.png"; // Reusing your existing logo

const Footer = () => {
  return (
    <footer className="bg-brand-primary pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(white 2px, transparent 2px)",
          backgroundSize: "30px 30px",
        }}
      ></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* 1. Brand & About */}
          <div className="flex flex-col items-start">
            {/* White pill background to make the logo pop on the dark background */}
            <div className="bg-white px-4 py-2 rounded-xl mb-6 inline-block shadow-lg">
              <img
                src={logo}
                alt="UBT Campus Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="font-body text-gray-300 text-sm leading-relaxed mb-8 font-medium">
              Empowering futures and delivering education without limits. UBT
              Campus is your trusted destination for globally recognized,
              UK-standard higher education right here in Sri Lanka.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="#facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#1877F2] hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-transparent"
              >
                <IoLogoFacebook className="w-5 h-5" />
              </a>
              <a
                href="#instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-gradient-to-tr hover:from-[#fd5949] hover:to-[#d6249f] hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-transparent"
              >
                <FaSquareInstagram className="w-5 h-5" />
              </a>
              <a
                href="#tiktok"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-black hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-transparent"
              >
                <AiFillTikTok className="w-5 h-5" />
              </a>
              <a
                href="#youtube"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-transparent"
              >
                <IoLogoYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:pl-8">
            <h4 className="text-white font-heading font-bold text-lg mb-6 tracking-wide">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#courses"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  Popular Courses
                </a>
              </li>
              <li>
                <a
                  href="#news-events"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  News & Events
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Top Programs */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6 tracking-wide">
              Top Programs
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <Link
                  to="/course-details"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  BSc Data Science
                </Link>
              </li>
              <li>
                <Link
                  to="/course-details"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  Master of Business Admin
                </Link>
              </li>
              <li>
                <Link
                  to="/course-details"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  BBA Accounting
                </Link>
              </li>
              <li>
                <Link
                  to="/course-details"
                  className="text-gray-400 font-body text-sm font-medium hover:text-brand-secondary transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-4 h-4 text-brand-secondary opacity-0 -ml-6 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0" />
                  HND in Computing
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Contact Information */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6 tracking-wide">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-secondary shrink-0 group-hover:bg-brand-secondary group-hover:text-white transition-colors duration-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-body text-sm font-semibold mb-1">
                    Campus Location
                  </p>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">
                    No. 227, First Floor,
                    <br />
                    Main Street, Kalmunai,
                    <br />
                    Sri Lanka.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-secondary shrink-0 group-hover:bg-brand-secondary group-hover:text-white transition-colors duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-body text-sm font-semibold mb-1">
                    Call Us
                  </p>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">
                    +94 77 731 0997
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-secondary shrink-0 group-hover:bg-brand-secondary group-hover:text-white transition-colors duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-body text-sm font-semibold mb-1">
                    Email Us
                  </p>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">
                    info@ubtc.edu.lk
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-gray-400 text-sm font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} UBT Campus. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="#"
              className="font-body text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="#"
              className="font-body text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
