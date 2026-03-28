import React from "react";
import { ArrowRight, Award, Users, Play } from "lucide-react"; // Kept for the UI icons
import { IoLogoFacebook, IoLogoYoutube } from "react-icons/io"; // Your React Icons
import { FaSquareInstagram } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#F8FAFC]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-secondary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-primary/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* ─── LEFT: COPY & TYPOGRAPHY ─── */}
        <div className="lg:w-1/2 flex flex-col items-start pt-10 lg:pt-0">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8 animate-fade-in-up">
            <Award className="w-4 h-4 text-brand-secondary" />
            <span className="font-heading font-bold text-xs tracking-widest uppercase text-brand-primary">
              UGC & WES Recognized
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-heading font-black text-brand-primary leading-[1.05] tracking-tight mb-6">
            Your Gateway to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-[#A5191F]">
              Global Qualifications.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 font-body leading-relaxed max-w-xl mb-10 font-medium">
            Empowering your future and fueling your hustle. Break barriers and
            experience UK-standard education right here at UBT Campus.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white bg-brand-secondary font-heading font-bold tracking-widest uppercase text-sm group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-secondary/30">
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full text-brand-primary bg-white border border-gray-200 font-heading font-bold tracking-widest uppercase text-sm group transition-all duration-300 hover:bg-gray-50 hover:-translate-y-1 hover:shadow-md">
              <div className="w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-secondary group-hover:text-white transition-colors duration-300">
                <Play className="w-3 h-3 fill-current" />
              </div>
              <span>Campus Tour</span>
            </button>
          </div>

          {/* ─── NEW: SOCIAL MEDIA LINKS (Using React-Icons) ─── */}
          <div className="flex items-center gap-6 mt-12 pt-8 border-t border-gray-200/60 w-full max-w-md">
            <span className="font-heading font-bold text-xs tracking-widest uppercase text-gray-400">
              Connect With Us
            </span>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a
                href="#facebook"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-primary transition-all duration-300 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] hover:-translate-y-1 hover:shadow-lg shadow-gray-200"
              >
                {/* Increased size slightly to w-5 h-5 for react-icons to look balanced */}
                <IoLogoFacebook className="w-5 h-5" />
              </a>

              {/* Instagram */}
              <a
                href="#instagram"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-primary transition-all duration-300 hover:bg-gradient-to-tr hover:from-[#fd5949] hover:to-[#d6249f] hover:text-white hover:border-transparent hover:-translate-y-1 hover:shadow-lg shadow-gray-200"
              >
                <FaSquareInstagram className="w-5 h-5" />
              </a>

              {/* TikTok */}
              <a
                href="#tiktok"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-primary transition-all duration-300 hover:bg-black hover:text-white hover:border-black hover:-translate-y-1 hover:shadow-lg shadow-gray-200"
              >
                <AiFillTikTok className="w-5 h-5" />
              </a>

              {/* YouTube */}
              <a
                href="#youtube"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-brand-primary transition-all duration-300 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] hover:-translate-y-1 hover:shadow-lg shadow-gray-200"
              >
                <IoLogoYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* ─── RIGHT: VISUAL & FLOATING CARDS ─── */}
        <div className="lg:w-1/2 relative flex justify-center lg:justify-end w-full mt-10 lg:mt-0">
          <div className="relative w-full max-w-[560px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-primary/20 border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
              alt="Students graduating"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply"></div>
          </div>

          {/* Floating Card 1: Students */}
          <div
            className="absolute -bottom-6 -left-6 sm:bottom-10 sm:-left-12 bg-white/90 backdrop-blur-md border border-white p-5 rounded-2xl shadow-xl shadow-brand-primary/10 flex items-center gap-4 animate-bounce hover:-translate-y-2 transition-transform duration-300"
            style={{ animationDuration: "3s" }}
          >
            <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="font-heading font-black text-2xl text-brand-primary">
                5,000+
              </p>
              <p className="font-body text-sm font-semibold text-gray-500 uppercase tracking-wider">
                Active Students
              </p>
            </div>
          </div>

          {/* Floating Card 2: Rating */}
          <div
            className="absolute top-10 -right-4 sm:-right-8 bg-white/90 backdrop-blur-md border border-white p-4 rounded-2xl shadow-xl shadow-brand-primary/10 flex flex-col gap-1 animate-bounce hover:-translate-y-2 transition-transform duration-300"
            style={{ animationDuration: "4s", animationDelay: "1s" }}
          >
            <div className="flex items-center gap-1 text-[#FFB800]">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="font-heading font-bold text-sm text-brand-primary mt-1">
              Excellence
            </p>
            <p className="font-body text-xs font-semibold text-gray-500 uppercase tracking-widest">
              Global Standard
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
