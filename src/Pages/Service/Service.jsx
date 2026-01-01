import React from "react";
import doctors from "../../assets/doctors.png";
import ratings from "../../assets/ratings.png";
import patients from "../../assets/patients.png";
import stuffs from "../../assets/stuffs.png";

const Service = () => {
  return (
    <div>
      <h1 className="text-[40px] font-extrabold text-center">
        We Provide Best Medical Services
      </h1>
      <p className="text-center mt-4 mb-8">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience.{" "}
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-10 rounded-xl space-y-2.5">
          <img src={doctors} alt="" />
          <h1 className="text-3xl md:text-6xl font-extrabold">199+</h1>
          <p className="text-2xl font-semibold text-[#aeaeae]">Total Doctors</p>
        </div>
        <div className="bg-white p-10 rounded-xl space-y-2.5">
          <img src={ratings} alt="" />
          <h1 className="text-3xl md:text-6xl font-extrabold">467+</h1>
          <p className="text-2xl font-semibold text-[#aeaeae]">Total Reviews</p>
        </div>
        <div className="bg-white p-10 rounded-xl space-y-2.5">
          <img src={patients} alt="" />
          <h1 className="text-3xl md:text-6xl font-extrabold">1900+</h1>
          <p className="text-2xl font-semibold text-[#aeaeae]">Patients</p>
        </div>
        <div className="bg-white p-10 rounded-xl space-y-2.5">
          <img src={stuffs} alt="" />
          <h1 className="text-3xl md:text-6xl font-extrabold">300+</h1>
          <p className="text-2xl font-semibold text-[#aeaeae]">Total Stuffs</p>
        </div>
      </div>
    </div>
  );
};

export default Service;
