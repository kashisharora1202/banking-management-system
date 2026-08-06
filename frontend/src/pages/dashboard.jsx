import React from "react";
import Navbar from "../pages/component/navbar.jsx";
import Sidebar from "../pages/component/sidebar.jsx";
import { Outlet } from "react-router-dom";

const dashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-t from-sky-800 to-sky-200">
      <Navbar />

      {/* Desktop */}
      <div className="hidden lg:flex">
        <Sidebar />
        <Outlet />
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <Sidebar />
        <div className="w-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default dashboard;