import React, { useState } from "react";
import {
  ChevronRight,
  CheckCircle2,
  ChevronDown,
  PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    "Overview",
    "Course Outline",
    "Entry Requirements",
    "Schedule",
    "Fees",
  ];

  return (
    <div className="min-h-screen bg-brand-light flex flex-col pt-24">
      {/* ─── HERO HEADER ─── */}
      <div className="w-full bg-brand-primary text-white py-16 px-6 sm:px-10 relative overflow-hidden">
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(white 2px, transparent 2px)",
            backgroundSize: "24px 24px",
          }}
        ></div>

        <div className="container max-w-[1400px] mx-auto relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 font-body text-xs sm:text-sm font-semibold tracking-wider uppercase text-gray-300 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/" className="hover:text-white transition-colors">
              Courses
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-brand-secondary">
              BSc (Hons) in Data Science
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight leading-tight">
            BSc (Hons) in Data Science <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-[#FF4E56]">
              (TOP UP) - UK
            </span>
          </h1>
        </div>
      </div>

      {/* ─── MAIN CONTENT AREA ─── */}
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10 py-16 flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* LEFT: STICKY SIDEBAR */}
        <div className="lg:w-1/3 flex flex-col gap-8">
          {/* Image & Action Card */}
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-brand-primary/5 border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
              alt="Course Student"
              className="w-full h-64 object-cover"
            />
            <div className="p-8 flex flex-col gap-4">
              <button className="relative overflow-hidden font-heading font-bold text-sm tracking-widest uppercase w-full py-4 rounded-full text-white bg-brand-secondary group transition-all duration-300 hover:shadow-lg">
                <span className="relative z-10">Register Online</span>
                <div className="absolute inset-0 w-full h-full bg-[#A5191F] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>
              </button>

              <button className="relative overflow-hidden font-heading font-bold text-sm tracking-widest uppercase w-full py-4 rounded-full text-brand-primary bg-brand-light border border-gray-200 group transition-all duration-300 hover:shadow-lg">
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                  Inquire Now
                </span>
                <div className="absolute inset-0 w-full h-full bg-brand-primary origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>
              </button>
            </div>
          </div>

          {/* Related Courses Block */}
          <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-brand-primary/5 border border-gray-100">
            <h3 className="font-heading font-bold text-xl text-brand-primary border-b border-brand-secondary pb-4 mb-6 inline-block">
              Related Courses
            </h3>
            <div className="flex flex-col gap-6">
              <Link to="#" className="group flex flex-col gap-1">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider group-hover:text-brand-secondary transition-colors">
                  Higher National Diploma
                </span>
                <span className="font-heading font-bold text-brand-primary text-sm group-hover:underline">
                  BTEC HND in Artificial Intelligence
                </span>
              </Link>
              <Link to="#" className="group flex flex-col gap-1">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider group-hover:text-brand-secondary transition-colors">
                  Higher National Diploma
                </span>
                <span className="font-heading font-bold text-brand-primary text-sm group-hover:underline">
                  BTEC HND in Cyber Security
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT: TABBED CONTENT */}
        <div className="lg:w-2/3 flex flex-col">
          {/* Tabs Navigation */}
          <div className="flex overflow-x-auto border-b border-gray-200 mb-10 pb-1 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() =>
                  setActiveTab(tab.toLowerCase().replace(" ", "-"))
                }
                className={`flex-shrink-0 px-6 py-4 font-heading font-bold text-sm tracking-widest uppercase transition-all duration-300 border-b-2 ${
                  activeTab === tab.toLowerCase().replace(" ", "-")
                    ? "border-brand-secondary text-brand-secondary"
                    : "border-transparent text-gray-400 hover:text-brand-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dynamic Content Rendering based on Active Tab */}
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-xl shadow-brand-primary/5 border border-gray-100 min-h-[400px]">
            {activeTab === "overview" && (
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-heading font-black text-brand-primary mb-6">
                  Course Overview
                </h2>
                <p className="font-body text-gray-600 leading-relaxed mb-6 font-medium">
                  A minimum grade CCD, one of which must be from a relevant
                  subject (or a minimum of 88 UCAS points). This globally
                  recognized degree provides a deep dive into data structures,
                  algorithms, and artificial intelligence models used in
                  top-tier tech companies.
                </p>
                <p className="font-body text-gray-600 leading-relaxed font-medium">
                  Applicants with relevant professional qualifications or
                  extensive professional experience will also be considered on a
                  case-by-case basis. Equip yourself with the skills to turn
                  complex data into actionable business strategies.
                </p>
              </div>
            )}

            {activeTab === "course-outline" && (
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-heading font-black text-brand-primary mb-6">
                  Course Outline
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="bg-brand-light p-6 rounded-2xl flex items-center justify-between cursor-pointer border border-gray-100 hover:border-brand-secondary transition-colors">
                    <span className="font-heading font-bold text-brand-primary">
                      Semester 1
                    </span>
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="bg-brand-light p-6 rounded-2xl flex items-center justify-between cursor-pointer border border-gray-100 hover:border-brand-secondary transition-colors">
                    <span className="font-heading font-bold text-brand-primary">
                      Semester 2
                    </span>
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "entry-requirements" && (
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-heading font-black text-brand-primary mb-6">
                  Entry Requirements
                </h2>
                <div className="flex flex-col gap-4 mb-10">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                    <span className="font-body text-gray-600 font-medium">
                      GCSE or O-Level in English and Mathematics at grade C or
                      above.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                    <span className="font-body text-gray-600 font-medium">
                      240 credits with at least a Merit from a Higher National
                      Diploma (HND).
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-heading font-bold text-brand-primary mb-4">
                  Required Documents
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />{" "}
                    Curriculum Vitae
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Passport
                    / NIC
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Service
                    Letter
                  </div>
                </div>
              </div>
            )}

            {activeTab === "schedule" && (
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-heading font-black text-brand-primary mb-6">
                  Schedule
                </h2>
                <div className="overflow-x-auto border border-gray-100 rounded-2xl">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-brand-light border-b border-gray-200 text-brand-primary font-heading font-bold text-sm">
                        <th className="py-4 px-6">Branch</th>
                        <th className="py-4 px-6">Delivery Mode</th>
                        <th className="py-4 px-6">Commencement</th>
                        <th className="py-4 px-6">Seats</th>
                      </tr>
                    </thead>
                    <tbody className="font-body text-gray-600 text-sm">
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-6 font-semibold">
                          Colombo Campus
                        </td>
                        <td className="py-4 px-6">Weekend</td>
                        <td className="py-4 px-6">20 Sept 2026</td>
                        <td className="py-4 px-6 font-bold text-brand-secondary">
                          50
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-6 font-semibold">
                          Kalmunai Branch
                        </td>
                        <td className="py-4 px-6">Blended Learning</td>
                        <td className="py-4 px-6">25 Sept 2026</td>
                        <td className="py-4 px-6 font-bold text-brand-secondary">
                          35
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "fees" && (
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-heading font-black text-brand-primary mb-6">
                  Fees Structure
                </h2>
                <p className="font-body text-gray-500 mb-8 text-sm">
                  Total investment is an approximate figure. Monthly instalment
                  plans are available. Conditions Apply.
                </p>

                {/* 2x2 Premium Grid for Fees */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Fee Card 1 */}
                  <div className="bg-brand-light rounded-[2rem] p-8 border border-gray-100 text-center flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
                    <h4 className="font-heading font-bold text-brand-primary mb-6">
                      Sri Lankan Students <br />
                      <span className="text-brand-secondary text-sm">
                        (Weekend)
                      </span>
                    </h4>
                    <div className="w-full mb-6 pb-6 border-b border-gray-200">
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                        Registration Fee
                      </p>
                      <p className="font-body font-black text-2xl text-brand-primary">
                        LKR 25,000
                      </p>
                    </div>
                    <div className="w-full">
                      <p className="text-xs text-brand-secondary font-bold uppercase tracking-widest mb-1">
                        Total Investment
                      </p>
                      <p className="font-body font-black text-3xl text-[#A5191F]">
                        LKR 750,000
                      </p>
                    </div>
                  </div>

                  {/* Fee Card 2 */}
                  <div className="bg-brand-light rounded-[2rem] p-8 border border-gray-100 text-center flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
                    <h4 className="font-heading font-bold text-brand-primary mb-6">
                      International Students <br />
                      <span className="text-brand-secondary text-sm">
                        (Weekend)
                      </span>
                    </h4>
                    <div className="w-full mb-6 pb-6 border-b border-gray-200">
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                        Registration Fee
                      </p>
                      <p className="font-body font-black text-2xl text-brand-primary">
                        USD 200
                      </p>
                    </div>
                    <div className="w-full">
                      <p className="text-xs text-brand-secondary font-bold uppercase tracking-widest mb-1">
                        Total Investment
                      </p>
                      <p className="font-body font-black text-3xl text-[#A5191F]">
                        USD 3,000
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
