import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin, Award } from "lucide-react";

const Courses = () => {
  const [activeTab, setActiveTab] = useState("popular");

  // Mock Data for Popular Courses
  const popularCourses = [
    {
      id: "bba-accounting",
      title: "BBA in Accounting",
      category: "Undergraduate",
      duration: "12 Months",
      mode: "Online + Physical",
      image:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
      description:
        "Equip yourself with a strong foundation in business management and accounting. Emphasizing analytical and quantitative skills.",
    },
    {
      id: "mba-admin",
      title: "Master of Business Admin (MBA)",
      category: "Master Degree",
      duration: "1 Year",
      mode: "Weekend Lectures",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
      description:
        "Tailored towards grooming executives for a future leadership role or those fast-tracked for management.",
    },
    {
      id: "bed-tesl",
      title: "Bachelor of Education - TESL",
      category: "Undergraduate",
      duration: "18 Months",
      mode: "Blended Learning",
      image:
        "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2070&auto=format&fit=crop",
      description:
        "Designed to give students the academic and technical skills to teach English as a Second Language effectively.",
    },
  ];

  // Mock Data for New Courses
  const newCourses = [
    {
      id: "bsc-data-science",
      title: "BSc in Data Science",
      category: "Undergraduate",
      duration: "3 Years",
      mode: "Physical",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      description:
        "Master the analytical tools and algorithms needed to thrive in the fast-paced world of big data and AI.",
    },
    {
      id: "hnd-computing",
      title: "HND in Computing",
      category: "Diploma",
      duration: "2 Years",
      mode: "Blended Learning",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
      description:
        "A comprehensive diploma covering software engineering, networking, and modern IT infrastructure.",
    },
    {
      id: "msc-cyber",
      title: "MSc Cyber Security",
      category: "Master Degree",
      duration: "1 Year",
      mode: "Online",
      image:
        "https://images.unsplash.com/photo-1510511459019-5efa320ca9c3?q=80&w=2070&auto=format&fit=crop",
      description:
        "Advanced training in ethical hacking, cryptography, and securing modern corporate network systems.",
    },
  ];

  const displayedCourses =
    activeTab === "popular" ? popularCourses : newCourses;

  return (
    <section
      id="courses"
      className="relative w-full py-16 lg:py-24 bg-white z-10"
    >
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* ─── SECTION HEADER & TOGGLE ─── */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-light border border-gray-100 shadow-sm mb-4">
            <Award className="w-4 h-4 text-brand-secondary" />
            <span className="font-heading font-bold text-xs tracking-widest uppercase text-brand-primary">
              World-Class Programs
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-heading font-black text-brand-primary tracking-tight mb-8">
            Explore Our Courses
          </h2>

          {/* Premium Toggle Switch */}
          <div className="flex items-center bg-brand-light p-1.5 rounded-full border border-gray-200">
            <button
              onClick={() => setActiveTab("popular")}
              className={`px-8 py-3 rounded-full font-heading font-bold text-sm tracking-wide transition-all duration-300 ${
                activeTab === "popular"
                  ? "bg-white text-brand-primary shadow-md"
                  : "text-gray-500 hover:text-brand-primary"
              }`}
            >
              Popular Courses
            </button>
            <button
              onClick={() => setActiveTab("new")}
              className={`px-8 py-3 rounded-full font-heading font-bold text-sm tracking-wide transition-all duration-300 ${
                activeTab === "new"
                  ? "bg-white text-brand-primary shadow-md"
                  : "text-gray-500 hover:text-brand-primary"
              }`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        {/* ─── COURSES GRID (3 Cards) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-[2rem] border border-gray-100 shadow-lg shadow-brand-primary/5 group transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-brand-primary/15 flex flex-col overflow-hidden"
            >
              {/* Image & Announcement Tag */}
              <div className="relative w-full h-64 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

                {/* Floating Tag */}
                <div className="absolute top-5 left-5 bg-brand-secondary text-white px-4 py-1.5 rounded-full shadow-lg">
                  <span className="font-heading font-bold text-[10px] tracking-widest uppercase">
                    {course.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow relative">
                <h3 className="text-2xl font-heading font-black text-brand-primary mb-4 leading-snug group-hover:text-brand-secondary transition-colors duration-300">
                  {course.title}
                </h3>

                {/* Meta Information (Duration & Mode) */}
                <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-gray-100 text-gray-500">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-brand-secondary" />
                    <span className="font-body text-sm font-semibold">
                      {course.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-brand-secondary" />
                    <span className="font-body text-sm font-semibold">
                      {course.mode}
                    </span>
                  </div>
                </div>

                <p className="font-body text-gray-500 text-sm leading-relaxed mb-8 line-clamp-2">
                  {course.description}
                </p>

                {/* Footer Action Button */}
                <div className="mt-auto">
                  <Link
                    to="/course-details"
                    className="relative flex items-center justify-between w-full overflow-hidden font-heading font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full text-brand-primary bg-brand-light group/btn transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/20"
                  >
                    <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-white">
                      View Details
                    </span>
                    <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:text-white" />
                    <div className="absolute inset-0 w-full h-full bg-brand-primary origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:scale-x-100"></div>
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

export default Courses;
