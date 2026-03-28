import React from "react";
import Hero from "./sections/Hero";
import Partners from "./sections/Partners";
import About from "./sections/About";
import WhyChooseUs from "./sections/WhyChooseUs";
import Courses from "./sections/Courses";
import NewsEvents from "./sections/NewsEvents";

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Partners />
      <About/>
      <WhyChooseUs/>
      <Courses/>
      <NewsEvents/>
    </div>
  );
};

export default Home;
