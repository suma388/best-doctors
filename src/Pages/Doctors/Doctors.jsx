import React from "react";
import Doctor from "../Doctor/Doctor";

const Doctors = ({ data }) => {
  return (
    <div className="mb-20">
      <h1 className="text-4xl font-extrabold text-center mb-4">
        Our Best Doctors
      </h1>
      <p className="text-center mx-auto mb-8 w-4/5">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience. Whether it's a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>
      <div className="mb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((doctor) => (
          <Doctor key={doctor.id} doctor={doctor}></Doctor>
        ))}
      </div>
      <div className="mx-auto w-3xs">
        <button className="py-4 px-8 font-bold text-xl text-white bg-[#176be4] rounded-full mx-auto hover:bg-[#3f87ec] cursor-pointer">
          View All Doctors
        </button>
      </div>
    </div>
  );
};

export default Doctors;
