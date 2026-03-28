import React from "react";
import { ShieldCheck, Lightbulb, TrendingUp } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: "Education Quality",
      description:
        "UBT Campus delivers globally recognized education, equipping students with industry-relevant skills for a successful future.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
    {
      id: 2,
      title: "Innovative & Inclusive Learning",
      description:
        "We nurture future leaders with innovative learning, ethical education, and global partnerships for academic and career excellence.",
      icon: <Lightbulb className="w-8 h-8" />,
    },
    {
      id: 3,
      title: "Expanding Opportunities",
      description:
        "UBT Campus expands access to quality education, empowering students to achieve their aspirations and build a brighter future.",
      icon: <TrendingUp className="w-8 h-8" />,
    },
  ];

  return (
    // bg-white ensures it flows completely seamlessly from the About section like a continuous book page
    <section
      id="why-choose-us"
      className="relative w-full pt-10 pb-24 bg-white z-10"
    >
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* ─── TOP: THE BIG BOX ─── */}
        {/* We add extra padding at the bottom (lg:pb-36) so the overlapping cards below don't cover the text */}
        <div className="relative w-full bg-brand-primary rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-primary/20 p-10 lg:p-16 lg:pb-36 flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-16 z-10">
          {/* Decorative glowing background elements inside the box for a premium feel */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-secondary/30 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#1A1C52] rounded-full blur-[100px] pointer-events-none"></div>

          {/* Left Side: Title */}
          <div className="relative z-10 lg:w-2/5 flex flex-col">
            <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-heading font-black text-white leading-[1.1] tracking-tight">
              Why Choose <br />
              <span className="text-brand-secondary">Our Course?</span>
            </h2>
            <div className="w-20 h-1.5 bg-brand-secondary rounded-full mt-6 shadow-[0_0_15px_rgba(206,32,39,0.5)]"></div>
          </div>

          {/* Right Side: Paragraph Content */}
          <div className="relative z-10 lg:w-3/5">
            <p className="font-body text-gray-200 text-base sm:text-lg leading-relaxed font-medium">
              UBT Campus is a leading institution offering diploma,
              undergraduate, and postgraduate programs aligned with industry
              needs. Partnered with Lincoln University College and the
              University of Cyberjaya, it provides globally recognized
              qualifications. With expert faculty, modern facilities, and
              affordable tuition, UBT ensures a quality, fast-track education.
              Emphasizing career support and innovation, it's the ideal choice
              for students aiming for academic and professional success.
            </p>
          </div>
        </div>

        {/* ─── BOTTOM: THE THREE THINGS (OVERLAPPING CARDS) ─── */}
        {/* -mt-20 pulls this entire grid UP so it overlaps the bottom of the blue box */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 -mt-16 lg:-mt-24 px-4 sm:px-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-100 shadow-xl shadow-brand-primary/5 transition-all duration-500 ease-out hover:-translate-y-4 hover:shadow-2xl hover:shadow-brand-primary/15 group flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Subtle top border accent line that sweeps in on hover */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-secondary origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>

              {/* Icon Container: Soft red background turning solid red on hover */}
              <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-brand-secondary mb-6 group-hover:bg-brand-secondary group-hover:text-white transition-colors duration-500 shadow-sm relative z-10">
                <div className="transition-transform duration-500 group-hover:scale-110">
                  {feature.icon}
                </div>
              </div>

              {/* Text Content */}
              <h4 className="text-xl sm:text-2xl font-heading font-bold text-brand-primary mb-4 leading-snug group-hover:text-brand-secondary transition-colors duration-300 relative z-10">
                {feature.title}
              </h4>
              <p className="font-body text-gray-600 leading-relaxed text-sm sm:text-base font-medium relative z-10">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
