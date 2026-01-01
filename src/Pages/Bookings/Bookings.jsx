import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import {
  getDataFormLocalStorge,
  removeFormStorage,
} from "../../Component/Utility/Utility";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Bookings = () => {
  const [booking, setBooking] = useState([]);
  const allData = useLoaderData();
  useEffect(() => {
    const storedData = getDataFormLocalStorge();
    const convertDta = storedData.map((b) => parseInt(b));
    const bookings = allData.filter((data) => convertDta.includes(data.id));
    setBooking(bookings);
  }, []);

  const handleRemove = (id) => {
    toast.error("Your Appointment Canceled !", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    removeFormStorage(id);
  };

  return (
    <div className="max-w-4xl mx-auto mt-16 px-4">
      <h2 className="text-3xl font-bold text-center">My Today Appointments</h2>
      <p className="text-center text-gray-500 mt-2 mb-8">
        Our platform connects you with verified, experienced doctors across
        various specialties – all at your convenience.
      </p>
      <ToastContainer />
      {booking.map((b, index) => (
        <div key={index} className="bg-white rounded-xl shadow-md mb-4 p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div>
              <h3 className="text-xl font-semibold">{b.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{b.education}</p>
              <p className="text-gray-500 text-sm mt-1">{b.workingPlace}</p>
            </div>

            {/* Fee */}
            <p className="text-gray-600 mt-4 md:mt-0">
              Appointment Fee :{" "}
              <span className="font-semibold">
                {b.consultationFee}Taka + Vat
              </span>
            </p>
          </div>

          <hr className="my-6" />

          {/* Cancel Button */}
          <button
            onClick={() => handleRemove(b.id)}
            className="w-full border border-red-500 text-red-500 py-3 rounded-2xl font-semibold hover:bg-red-500 hover:text-white transition"
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  );
};

export default Bookings;
