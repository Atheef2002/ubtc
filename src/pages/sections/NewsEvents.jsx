import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, MapPin } from "lucide-react";

const NewsEvents = () => {
  const items = [
    {
      id: "slim-award",
      type: "Event",
      title: "SLIM Regional Award Ceremony 2024",
      date: "23",
      month: "MAY",
      location: "Opulent River Face Hotel",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
      excerpt:
        "UBT Campus Kalmunai represented at the SLIM Regional Award Ceremony. A night of recognition celebrating excellence across Sri Lanka.",
    },
    {
      id: "python-workshop",
      type: "News",
      title: "Free Certificate in Python for Beginners",
      date: "07",
      month: "APR",
      location: "Online Workshop",
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=2089&auto=format&fit=crop",
      excerpt:
        "Kickstart your programming journey! Whether you're a student or aspiring developer, this free workshop will equip you with essential Python skills.",
    },
    {
      id: "convocation-2026",
      type: "Event",
      title: "Annual Grand Convocation 2026",
      date: "15",
      month: "AUG",
      location: "BMICH, Colombo",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
      excerpt:
        "Celebrating the hard work and dedication of our graduating class. Join us as we honor the future leaders of the business and technology world.",
    },
  ];

  return (
    // bg-brand-light provides a soft, borderless transition from the bg-white Courses section
    <section
      id="news-events"
      className="relative w-full py-20 lg:py-28 bg-white z-10"
    >
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* ─── SECTION HEADER ─── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-100 shadow-sm mb-4">
              <Calendar className="w-4 h-4 text-brand-secondary" />
              <span className="font-heading font-bold text-xs tracking-widest uppercase text-brand-primary">
                Happenings at UBT
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-heading font-black text-brand-primary tracking-tight">
              News & Events
            </h2>
          </div>

          <Link
            to="#"
            className="font-heading font-bold text-sm tracking-widest uppercase text-brand-primary flex items-center gap-2 group hover:text-brand-secondary transition-colors"
          >
            View All Updates
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ─── GRID LAYOUT ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {items.map((item) => (
            <div key={item.id} className="group relative flex flex-col h-full">
              {/* Image Container */}
              <div className="relative w-full h-72 rounded-[2rem] overflow-hidden shadow-lg shadow-brand-primary/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>

                {/* Floating Date Badge */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-3 flex flex-col items-center justify-center min-w-[70px] shadow-xl">
                  <span className="font-heading font-black text-2xl text-brand-secondary leading-none">
                    {item.date}
                  </span>
                  <span className="font-body text-xs font-bold text-brand-primary uppercase tracking-widest mt-1">
                    {item.month}
                  </span>
                </div>
              </div>

              {/* Overlapping Content Card */}
              {/* -mt-16 pulls the white card UP over the image, creating a stunning 3D overlap effect */}
              <div className="relative mx-6 -mt-16 bg-white rounded-[2rem] p-8 shadow-xl shadow-brand-primary/5 border border-gray-50 flex flex-col flex-grow transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-brand-primary/10">
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${item.type === "News" ? "text-[#10B981]" : "text-brand-secondary"}`}
                >
                  {item.type}
                </span>

                <h3 className="text-xl font-heading font-bold text-brand-primary mb-4 leading-snug group-hover:text-brand-secondary transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="font-body text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {item.excerpt}
                </p>

                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span className="font-body text-xs font-semibold truncate max-w-[120px]">
                      {item.location}
                    </span>
                  </div>
                  <Link
                    to="/event-details"
                    className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-primary group-hover:bg-brand-secondary group-hover:text-white transition-colors duration-300"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsEvents;
