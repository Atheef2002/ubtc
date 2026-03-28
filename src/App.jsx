import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PreLoader from "./components/PreLoader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // 1. Imported the Footer
import Home from "./pages/Home";
import CourseDetails from "./pages/CourseDetails";
import EventDetails from "./pages/EventDetails";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 4000);

    const removeTimer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-brand-light flex flex-col">
        {isLoading && <PreLoader isFadingOut={isFadingOut} />}

        <Navbar />

        {/* This container ensures the Footer stays at the bottom */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/course-details" element={<CourseDetails />} />
            <Route path="/event-details" element={<EventDetails />} />
          </Routes>
        </main>

        {/* 2. Footer called here so it appears on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
