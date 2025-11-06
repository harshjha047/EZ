import React from "react";
import HeroTextSide from "../Components/Hero/HeroTextSide";
import { src } from "../Components/Source";

function Hero() {
  return (
    <>
      <section className="flex justify-center items-center flex-wrap">
        <artical className="md:w-[48%] w-full md:flex hidden flex-col  border-black justify-center gap-14 items-center h-screen">
          <img src={src.HeroMandala} className="h-[60%]" alt="" />
        </artical>
        <artical className="md:w-[40vw] w-full flex flex-col  border-black justify-center gap-14 items-center h-screen p-2">
          <HeroTextSide />
        </artical>
      </section>
    </>
  );
}

export default Hero;
