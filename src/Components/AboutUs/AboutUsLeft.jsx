import React from "react";
import AboutUsDataSection from "./AboutUsDataSection";

function AboutUsLeft() {
  return (
    <section className="flex justify-center  items-center flex-col md:w-[30vw] w-full  border-black mr-4">
        <div className="h-[10vh]"></div>
      <header className="halant text-2xl text-center">
        A montage of familiar faces and names.
      </header>
      <p className="p-4 text-center text-sm mb-16">
        Some stories come from the biggest names. Others begin with bold, rising
        voices. We’ve been fortunate to walk alongside both - listening,
        creating, and building stories that matter.
      </p>
      <AboutUsDataSection />
    </section>
  );
}

export default AboutUsLeft;
