import React from "react";
import heroImg from "../../assets/hero-1.png";
import heroImg2 from "../../assets/hero-2.png";
const Banner = () => {
  return (
    <div className="mt-10 p-16 border-2 border-white rounded-3xl bg-gradient-to-b from-[#f0f0f0] to-[#fdfdfc] mb-20">
      <h1 className="mb-4 font-extrabold text-5xl text-center">
        Dependable Care, Backed by Trusted Professionals.
      </h1>
      <p className="font-medium text-center mb-6">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience. Whether it's a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>
      <div className="flex gap-6 justify-center items-center">
        <img src={heroImg} alt="" />
        <img src={heroImg2} alt="" />
      </div>
    </div>
  );
};

export default Banner;
