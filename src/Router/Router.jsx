import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Root from "../Root/Root";
import Home from "../Component/Home/Home";
import Blogs from "../Pages/Blogs/Blogs";
import Details from "../Pages/Details/Details";
import Bookings from "../Pages/Bookings/Bookings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: (
      <h1 className="text-5xl font-bold text-center mt-40">Not Found</h1>
    ),
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("/public/doctors.json").then((res) => res.json()),
        Component: Home,
      },
      {
        path: "bookings",
        loader: () => fetch("/public/doctors.json").then((res) => res.json()),
        Component: Bookings,
      },
      {
        path: "blogs",
        Component: Blogs,
      },
      {
        path: "details/:id",
        loader: () => fetch("/public/doctors.json").then((res) => res.json()),
        Component: Details,
      },
    ],
  },
]);
