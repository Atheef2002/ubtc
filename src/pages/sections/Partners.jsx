import React from "react";

// Importing all partner logos from the assets folder based on your screenshot
import partner1 from "../../assets/img/partners-1.png";
import partner2 from "../../assets/img/partners-2.png";
import partner3 from "../../assets/img/partners-3.png";
import partner4 from "../../assets/img/partners-4.png";
import partner5 from "../../assets/img/partners-5.png";
import partner6 from "../../assets/img/partners-6.png";
import partner7 from "../../assets/img/partners-7.png";

const Partners = () => {
  // Array of logos to map through
  const logos = [
    partner1,
    partner2,
    partner3,
    partner4,
    partner5,
    partner6,
    partner7,
  ];

  return (
    <section className="py-20 bg-white overflow-hidden border-b border-gray-100 relative">
      {/* ─── SECTION HEADING ─── */}
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10 mb-16 flex flex-col items-center text-center">
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-brand-primary tracking-tight mb-4">
          Recognized & Approved By Global Institutions
        </h2>
        <div className="w-24 h-1.5 bg-brand-secondary rounded-full"></div>
      </div>

      {/* ─── INFINITE SCROLLING MARQUEE ─── */}
      {/* Adding gradient fading on the left and right edges for a premium "disappearing" effect */}
      <div className="relative flex w-full overflow-hidden group">
        {/* Left Edge Fade Overlay */}
        <div className="absolute top-0 left-0 w-16 sm:w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>

        {/* Right Edge Fade Overlay */}
        <div className="absolute top-0 right-0 w-16 sm:w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* The Animated Track - Scrolls Left to Right and pauses on hover */}
        {/* w-max ensures the track is exactly as wide as all content combined, fixing any overlapping */}
        <div className="flex w-max animate-scroll-ltr group-hover:pause-animation items-center">
          {/* 
            We map over the array TWICE [...logos, ...logos] to create an endless seamless loop.
          */}
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              /* 
                1. flex-shrink-0 guarantees they NEVER overlap or squish.
                2. w-[100vw] on mobile (1 item visible).
                3. md:w-[50vw] on tablets (2 items visible).
                4. lg:w-[33.33vw] on desktop (Exactly 3 items visible at a glance!).
              */
              className="flex-shrink-0 w-[100vw] md:w-[50vw] lg:w-[33.33vw] flex justify-center items-center px-8"
            >
              <img
                src={logo}
                alt={`Partner Logo ${index + 1}`}
                /* Images are now natively full color and made significantly larger (h-32 to h-40) */
                className="h-28 sm:h-32 md:h-40 w-auto object-contain transition-transform duration-300 ease-out hover:scale-110 cursor-pointer drop-shadow-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
