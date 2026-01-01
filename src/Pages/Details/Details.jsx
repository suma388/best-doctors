import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { CiWarning } from "react-icons/ci";
import { setDataTolocalStorge } from "../../Component/Utility/Utility";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Details.css";

const Details = () => {
  const [cancel, setCancel] = useState(false);
  const { id } = useParams();
  const ids = parseInt(id);
  const allData = useLoaderData();
  const data = allData.find((d) => d.id === ids);

  const handleBooking = (ids) => {
    setCancel(!cancel);
    setDataTolocalStorge(ids);
  };
  return (
    <div className="px-40">
      <div className="bg-white mb-6 py-12 px-20 rounded-2xl mt-14">
        <h1 className="text-3xl font-extrabold text-center mb-4">
          Doctor’s Profile Details
        </h1>
        <p className="font-medium text-center">
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor
          amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis
          turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>
      <section className="p-8 rounded-2xl bg-white mb-4 flex gap-8">
        <div>
          <img
            className="w-[335px] h-[383px] rounded-2xl"
            src={data.image}
            alt=""
          />
        </div>
        <div>
          <h2 className="font-extrabold text-2xl mb-3">{data.name}</h2>
          <h3 className="mb-5  font-medium text-lg text-[#6f6f6f]">
            {data.education}
          </h3>
          <h3 className="mb-2 font-medium text-lg text-[#6f6f6f]">
            Working at :
          </h3>
          <h2 className="font-extrabold text-xl mb-4 pb-4 border-b-2 border-dashed border-[#cecfce] ">
            {data.workingPlace}
          </h2>
          <h4 className="mb-4 pb-4 border-b-2 border-dashed border-[#cecfce] text-lg font-medium text-[#6f6f6f] mb-5">
            Reg No. {data.registrationNumber}
          </h4>
          <h2 className="text-left font-bold text-lg mb-3 flex gap-3  items-center">
            {data.available ? "Availability" : "Not Availability Right Now"}{" "}
            {data.availableDays.map((day, index) => (
              <button
                className="bg-[#fff5e4] text-[#ffb439] border border-[#ffb439] py-1 px-2 rounded-full"
                key={index}
              >
                {day}
              </button>
            ))}
          </h2>
          <h2 className="font-bold ">
            Consultation Fee :{" "}
            <span className="ml-2 text-[#166ae5]">
              Taka : {data.consultationFee}
            </span>
            <span className="text-[#919090]"> (incl. Vat)</span>{" "}
            <span className="text-[#166ae5] font-normal">Par consultation</span>
          </h2>
        </div>
      </section>
      <section className="p-8 bg-white rounded-2xl">
        <h3 className="font-extrabold text-2xl text-center mb-8">
          Book an Appointment
        </h3>
        <ToastContainer />
        <h3 className="font-bold text-lg flex justify-between items-center mb-10">
          Availability{" "}
          <button className="bg-[#e6f5ea] text-[#5cbb75] border border-[#5cbb75] py-1 px-3 rounded-full">
            Doctor Available Today
          </button>
        </h3>
        <p className="py-2 px-3 bg-[#fff5e5] text-[#d4880e] rounded-full mb-6">
          <small className="flex items-center gap-1 text-[15px]">
            <CiWarning size={15} />
            Due to high patient volume, we are currently accepting appointments
            for today only. We appreciate your understanding and cooperation.
          </small>
        </p>
        <button
          onClick={() => handleBooking(ids)}
          className={`text-xl font-bold p-3 w-full rounded-full text-white bg-[#176ae4] cursor-pointer hover:bg-[#2c7ef9] ${
            cancel ? "red" : "blue"
          }`}
        >
          Book Appointment Now
          {/* {cancel ? "Cancel Appointment" : "Book Appointment Now"} */}
        </button>
      </section>
    </div>
  );
};

export default Details;
