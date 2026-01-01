import React from "react";
import { MdLocalHospital } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { IoLogoYoutube } from "react-icons/io5";
const Footer = () => {
  return (
    <div className="my-20 px-8 md:px-52 md:py-18 m-auto text-center bg-white">
      <div className="flex gap-3 justify-center items-center mb-8">
        <MdLocalHospital className="text-[#176be5] rounded-full" size={48} />
        <h1 className="text-3xl font-extrabold">Phudu</h1>
      </div>
      <div className="flex gap-8 md:gap-12 md:text-lg font-medium justify-center items-center pb-8 border-b-2 border-[#efeeee] mb-5">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/bookings">My-Booking</NavLink>
        <NavLink to="/blogs">Blogs</NavLink>
        <NavLink>Contact</NavLink>
      </div>
      <div className="flex gap-5 justify-center items-center">
        <FaFacebook size={25} className=" text-[#176be5]" />
        <IoLogoLinkedin size={25} className=" text-[#176be5]" />
        <IoLogoYoutube size={25} className=" text-red-500" />
      </div>
    </div>
  );
};

export default Footer;
