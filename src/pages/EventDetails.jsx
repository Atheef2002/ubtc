import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Calendar, MapPin, Share2, User } from "lucide-react";

const EventDetails = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col pt-24">
      {/* ─── HERO HEADER ─── */}
      <div className="relative w-full h-[400px] lg:h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
          alt="SLIM Regional Award"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/60 to-transparent"></div>

        <div className="absolute bottom-0 left-0 w-full pb-16 px-6 sm:px-10">
          <div className="container max-w-[1400px] mx-auto relative z-10">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 font-body text-xs sm:text-sm font-semibold tracking-wider uppercase text-gray-300 mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/" className="hover:text-white transition-colors">
                News & Events
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-brand-secondary">SLIM Awards 2024</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="bg-brand-secondary text-white px-4 py-1.5 rounded-full font-heading font-bold text-[10px] tracking-widest uppercase">
                Event
              </span>
              <div className="flex items-center gap-2 text-white/80 font-body text-sm font-medium">
                <Calendar className="w-4 h-4" />
                23 May 2024
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight leading-tight max-w-4xl">
              SLIM Regional Award Ceremony 2024
            </h1>
          </div>
        </div>
      </div>

      {/* ─── ARTICLE CONTENT ─── */}
      <div className="container max-w-[1400px] mx-auto px-6 sm:px-10 py-16 flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* LEFT: Main Article */}
        <div className="lg:w-2/3 flex flex-col">
          <div className="prose prose-lg max-w-none text-gray-600 font-body leading-relaxed">
            <p className="font-medium text-xl text-brand-primary leading-relaxed mb-8">
              UBT Campus Kalmunai is proud to announce that our Branch Manager,
              Mr. Askam Azees, represented UBT Campus at the SLIM Regional Award
              Ceremony 2024 – A Night of Recognition, held at the Opulent River
              Face Hotel, Nawala.
            </p>

            <p className="mb-6">
              This prestigious event brought together regional leaders, industry
              experts, and changemakers to celebrate excellence and outstanding
              achievements across Sri Lanka's educational and corporate sectors.
            </p>

            <div className="my-10 border-l-4 border-brand-secondary pl-6 italic text-gray-500 font-medium">
              "It was an absolute honour for UBT Campus to be part of this
              inspiring evening, strengthening our commitment to professional
              growth, recognition, and regional collaboration."
            </div>

            <p className="mb-6">
              We extend our heartfelt thanks to SLIM (Sri Lanka Institute of
              Marketing) for organizing such a meaningful and spectacular event,
              and for consistently recognizing the contributions that shape the
              future of our industries. This participation further cements UBT
              Campus's standing as an institution dedicated not just to academic
              excellence, but to active industry integration.
            </p>

            <img
              src="https://images.unsplash.com/photo-1540317580384-e5d43867caa6?q=80&w=2070&auto=format&fit=crop"
              alt="Award presentation"
              className="w-full rounded-[2rem] shadow-lg my-10 object-cover h-[400px]"
            />

            <h3 className="text-2xl font-heading font-bold text-brand-primary mt-10 mb-4">
              Looking Ahead
            </h3>
            <p className="mb-6">
              As we move forward, UBT Campus remains dedicated to fostering
              leadership, encouraging innovation, and providing our students
              with unparalleled exposure to the corporate world. Events like
              these serve as a reminder of the vast opportunities waiting for
              those who strive for excellence.
            </p>
          </div>
        </div>

        {/* RIGHT: Sidebar */}
        <div className="lg:w-1/3 flex flex-col gap-8">
          {/* Event Info Card */}
          <div className="bg-brand-light rounded-[2rem] p-8 border border-gray-100 shadow-xl shadow-brand-primary/5">
            <h3 className="font-heading font-bold text-xl text-brand-primary border-b border-gray-200 pb-4 mb-6">
              Event Details
            </h3>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-secondary shrink-0 shadow-sm">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                    Date & Time
                  </p>
                  <p className="font-body font-semibold text-brand-primary text-sm">
                    23 May 2024, 6:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-secondary shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                    Venue
                  </p>
                  <p className="font-body font-semibold text-brand-primary text-sm">
                    Opulent River Face Hotel, Nawala
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-secondary shrink-0 shadow-sm">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                    Representative
                  </p>
                  <p className="font-body font-semibold text-brand-primary text-sm">
                    Mr. Askam Azees
                  </p>
                </div>
              </div>
            </div>

            {/* Share Button */}
            <button className="mt-8 w-full flex items-center justify-center gap-2 py-4 rounded-full border-2 border-brand-primary text-brand-primary font-heading font-bold text-sm tracking-widest uppercase hover:bg-brand-primary hover:text-white transition-all duration-300">
              <Share2 className="w-4 h-4" /> Share Article
            </button>
          </div>

          {/* Other Recent News */}
          <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl shadow-brand-primary/5">
            <h3 className="font-heading font-bold text-xl text-brand-primary border-b border-gray-200 pb-4 mb-6">
              Recent News
            </h3>
            <div className="flex flex-col gap-6">
              <Link to="#" className="group flex gap-4 items-center">
                <img
                  src="https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=2089&auto=format&fit=crop"
                  className="w-16 h-16 rounded-xl object-cover"
                  alt="Python"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider">
                    07 Apr 2024
                  </span>
                  <span className="font-heading font-bold text-brand-primary text-sm group-hover:text-brand-secondary transition-colors line-clamp-2">
                    Free Certificate in Python for Beginners
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
