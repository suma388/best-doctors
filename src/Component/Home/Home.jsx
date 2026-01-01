import React, { Suspense } from "react";
import Banner from "../../Pages/Banner/Banner";
import Doctors from "../../Pages/Doctors/Doctors";
import { useLoaderData } from "react-router-dom";
import Service from "../../Pages/Service/Service";
import { HiH1 } from "react-icons/hi2";

const Home = () => {
  const data = useLoaderData();
  return (
    <div className="px-14">
      <Suspense fallback={<h1>Loading...</h1>}>
        <Banner></Banner>
        <Doctors data={data}></Doctors>
      </Suspense>
      <Service></Service>
    </div>
  );
};

export default Home;
