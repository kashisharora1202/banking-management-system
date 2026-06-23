import React from "react";
import Navbar from "../pages/component/navbar.jsx";
import Sidebar from "../pages/component/sidebar.jsx";
import { Outlet } from "react-router-dom";

const dashboard = () => {
 
  return (
    <div className="h-screen w-full bg-gradient-to-t from-sky-800 to-sky-200 ">
      <Navbar />
      <div className=" flex" >
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
};

export default dashboard;
