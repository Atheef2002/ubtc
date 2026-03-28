import React from "react";
import { Users, BookOpen, Calendar, Award, CheckCircle2 } from "lucide-react";

const About = () => {
  const programs = [
    "Higher National Diplomas (HNDs)",
    "Bachelor’s Top-Up Degrees",
    "Master’s Degrees (MBA)",
    "Professional Certifications",
    "Corporate Training Programs",
  ];

  const stats = [
    {
      id: 1,
      number: "10",
      label: "Students",
      icon: <Users className="w-8 h-8" />,
    },
    {
      id: 2,
      number: "26",
      label: "Courses",
      icon: <BookOpen className="w-8 h-8" />,
    },
    {
      id: 3,
      number: "02",
      label: "Events",
      icon: <Calendar className="w-8 h-8" />,
    },
    {
      id: 4,
      number: "03",
      label: "Trainers",
      icon: <Award className="w-8 h-8" />,
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full py-24 bg-white border-b border-gray-100"
    >
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* ─── TOP: TEXT & STAGGERED IMAGES ─── */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">
          {/* Left: Typography & Content */}
          <div className="lg:w-1/2 flex flex-col items-start">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-light border border-gray-100 shadow-sm mb-6">
              <span className="font-heading font-bold text-xs tracking-widest uppercase text-brand-secondary">
                About UBT Campus
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-heading font-black text-brand-primary leading-[1.15] tracking-tight mb-6">
              Empowering Futures. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-[#A5191F]">
                Delivering Education Without Limits.
              </span>
            </h2>

            <p className="text-gray-600 font-body text-lg leading-relaxed mb-6 font-medium">
              Established in 2017, Universal Business and Technology Campus (UBT
              Campus) is a pioneering higher education institution in Eastern
              Sri Lanka, committed to delivering quality, accessible education
              at your doorstep.
            </p>

            {/* Origin Story Highlight Box */}
            <div className="pl-6 border-l-4 border-brand-secondary mb-8">
              <p className="text-gray-500 font-body text-md leading-relaxed">
                A proud sister company of the Institute of Global Knowledge
                (IGK), UBT Campus was born from a vision initiated in 2013 to
                eliminate the barriers of distance, cost, and limited access
                that hindered students in the region.
              </p>
            </div>

            <p className="text-gray-600 font-body text-md leading-relaxed mb-6">
              Today, UBT Campus is a trusted destination for higher learning,
              providing a diverse portfolio of programs. We partner with
              globally recognized institutions such as the University of
              Cyberjaya and Lincoln University College, Malaysia, as well as LMQ
              UK, and Qualifi UK to ensure our students receive internationally
              accredited qualifications, right here in Kalmunai.
            </p>

            {/* Programs List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mb-8 w-full">
              {programs.map((program, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                  <span className="font-body text-sm font-semibold text-brand-primary leading-tight">
                    {program}
                  </span>
                </div>
              ))}
            </div>

            {/* Conclusion/Action */}
            <div className="bg-brand-light px-6 py-4 rounded-2xl border border-gray-100 w-full">
              <p className="font-heading font-bold text-brand-primary text-sm tracking-wide">
                Join us at UBT Campus — where ambition meets opportunity, and
                your future truly begins.
              </p>
            </div>
          </div>

          {/* Right: Premium Staggered Image Collage */}
          <div className="lg:w-1/2 relative flex justify-center w-full min-h-[500px] mt-10 lg:mt-0">
            {/* Back Image (Large) */}
            <div className="absolute top-0 right-0 w-[80%] h-[85%] rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-primary/10">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
                alt="Students graduating"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply"></div>
            </div>

            {/* Front Image (Smaller, overlapping, with Red Border) */}
            <div className="absolute bottom-0 left-0 w-[60%] h-[60%] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop"
                alt="Campus Facilities"
                className="w-full h-full object-cover"
              />
              {/* Red overlay accent */}
              <div className="absolute inset-0 bg-brand-secondary/20 mix-blend-multiply"></div>
            </div>

            {/* Decorative Dots Pattern */}
            <div
              className="absolute -z-10 -bottom-8 -right-8 w-32 h-32 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(#222467 2px, transparent 2px)",
                backgroundSize: "16px 16px",
              }}
            ></div>
          </div>
        </div>

        {/* ─── BOTTOM: UNIQUE STATS GRID ─── */}
        <div className="mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="group relative bg-brand-light rounded-[2rem] p-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-primary/10 border border-gray-100"
              >
                {/* Sweeping background effect on hover */}
                <div className="absolute inset-0 w-full h-full bg-brand-primary origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100 z-0"></div>

                {/* Icon Container */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-white text-brand-secondary flex items-center justify-center mb-4 shadow-sm group-hover:text-brand-primary transition-colors duration-300">
                  {stat.icon}
                </div>

                {/* Number */}
                <h3 className="relative z-10 text-5xl sm:text-6xl font-heading font-black text-brand-primary mb-1 group-hover:text-white transition-colors duration-300">
                  {stat.number}
                </h3>

                {/* Label */}
                <p className="relative z-10 font-body text-sm sm:text-base font-bold text-gray-500 uppercase tracking-widest group-hover:text-brand-light transition-colors duration-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
