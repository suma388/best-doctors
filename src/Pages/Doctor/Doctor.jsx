import React from "react";
import { Link } from "react-router-dom";

const Doctor = ({ doctor }) => {
  const { id, image, experience, name, education, registrationNumber } = doctor;
  return (
    <div className="p-8 bg-white rounded-2xl">
      <img
        className="w-[347px] h-[248px] rounded-2xl mb-4"
        src={image}
        alt=""
      />
      <div className="flex gap-3 mb-4">
        <h3 className="py-2 px-4 bg-[#e7f5ea] text-[#179f3b] border border-[#179f3b] rounded-full">
          Available
        </h3>
        <h3 className="bg-[#e8f1fd] text-[#669cec] border border-[#669cec] py-2 px-4 rounded-full">
          {experience}
        </h3>
      </div>
      <h2 className="font-extrabold text-2xl mb-3">{name}</h2>
      <h3 className="mb-4 pb-4 border-b-2 border-dashed border-[#cecfce] font-medium text-lg text-[#6f6f6f]">
        {education}
      </h3>
      <h4 className="text-lg font-medium text-[#6f6f6f] mb-5">
        Reg No. {registrationNumber}
      </h4>
      <Link to={`/details/${id}`}>
        <button className="p-3 text-xl font-bold w-full rounded-full text-[#176be4] border border-[#176be4] hover:bg-[#3175d4] hover:text-white cursor-pointer">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default Doctor;
