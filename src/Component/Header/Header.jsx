import React from "react";
import { NavLink } from "react-router-dom";
import { MdLocalHospital } from "react-icons/md";

const Header = () => {
  return (
    <div className=" py-3  flex justify-around items-center">
      <div className="flex gap-3 justify-center items-center">
        <MdLocalHospital className="text-[#176be5] rounded-full" size={48} />
        <h1 className="text-3xl font-extrabold">Phudu</h1>
      </div>
      <div className="flex gap-12 text-lg font-medium">
        <NavLink
          style={({ isActive }) => ({
            color: isActive ? "green" : "black",
            fontWeight: isActive ? "bold" : "normal",
            textDecoration: isActive ? "underline" : "none",
          })}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          style={({ isActive }) => ({
            color: isActive ? "green" : "black",
            fontWeight: isActive ? "bold" : "normal",
            textDecoration: isActive ? "underline" : "none",
          })}
          to="/bookings"
        >
          My-Booking
        </NavLink>
        <NavLink
          to="/blogs"
          style={({ isActive }) => ({
            color: isActive ? "green" : "black",
            fontWeight: isActive ? "bold" : "normal",
            textDecoration: isActive ? "underline" : "none",
          })}
        >
          Blogs
        </NavLink>
        <NavLink>Contact</NavLink>
      </div>
      <div>
        <button className="py-6 px-7 btn text-white bg-[#176be5] rounded-full text-xl font-bold">
          Emergency
        </button>
      </div>
    </div>
  );
};

export default Header;
