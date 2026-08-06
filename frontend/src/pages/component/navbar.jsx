import React from "react";
import Logo from "../logo";
import { Link } from "react-router-dom";

const navbar = () => {
  const user = JSON.parse(localStorage.getItem("data"));
  const useraccountno = user.user.accountno;

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden lg:flex h-30 w-full bg-transparent border-2 justify-around items-center">
        <div>
          <Logo />
        </div>

        <h2 className="h-20 w-35 bg-sky-800 text-center p-2 py-4 text-white font-bold rounded-2xl">
          Account No: {useraccountno}
        </h2>

        <h2 className="h-20 w-25 bg-sky-800 text-center p-2 py-6 text-white font-bold rounded-2xl">
          Welcome
        </h2>

        <Link
          to="/"
          className="h-20 w-25 bg-sky-800 text-center p-2 py-6 text-white font-bold rounded-2xl"
        >
          Log Out
        </Link>
      </div>

      {/* Mobile Navbar */}
      <div className="lg:hidden w-full border-2 px-3 py-4 flex flex-col items-center gap-4">

        {/* Logo */}
        <Logo />

        {/* Account Number */}
        <div className="w-full bg-sky-800 rounded-xl py-3 text-center">
          <h2 className="text-white font-bold text-sm">
            Account No: {useraccountno}
          </h2>
        </div>

        {/* Welcome + Logout */}
        <div className="w-full flex justify-between gap-3">

          <div className="flex-1 bg-sky-800 rounded-xl py-3 text-center">
            <h2 className="text-white font-bold text-sm">
              Welcome
            </h2>
          </div>

          <Link
            to="/"
            className="flex-1 bg-sky-800 rounded-xl py-3 text-center text-white font-bold text-sm"
          >
            Log Out
          </Link>

        </div>

      </div>
    </>
  );
};

export default navbar;