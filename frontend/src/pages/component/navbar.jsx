import React from "react";
import Logo from "../logo";
import { Link } from "react-router-dom";

const navbar = () => {
  const user = JSON.parse(localStorage.getItem("data"));
  const useraccountno = user.user.accountno;

  return (
    <div className="h-30 w-full bg-transparent border-2 flex justify-around items-center  ">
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
        className="h-20 w-25 bg-sky-800 text-center p-2 py-6 text-white font-bold rounded-2xl">
        Log Out
      </Link>
    </div>
  );
};

export default navbar;
