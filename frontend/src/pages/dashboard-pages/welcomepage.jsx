import React from "react";
import { data } from "react-router-dom";

const welcomepage = () => {
  const data = localStorage.getItem("data");
  const userdata = JSON.parse(data);
  console.log(userdata);

  return (
    <div
      className="
        w-full
        min-h-[calc(100vh-120px)]
        flex
        flex-col
        lg:flex-row
        justify-center
        items-center
        gap-8
        lg:gap-10
        px-4
        py-6
      "
    >
      {/* Text */}
      <div className="flex flex-col justify-center items-center text-center">
        <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Welcome{" "}
          <span className="text-red-700 text-4xl sm:text-5xl lg:text-6xl italic">
            {userdata.user.username}
          </span>
        </p>

        <p className="text-2xl sm:text-3xl lg:text-5xl font-bold mt-3">
          in our
        </p>

        <p className="text-2xl sm:text-3xl lg:text-5xl font-bold mt-2">
          Banking Management System
        </p>
      </div>

      {/* Logo */}
      <div
        className="
          h-52 w-52
          sm:h-64 sm:w-64
          lg:h-100 lg:w-100
          bg-[url('./assest/logo.png')]
          bg-contain
          bg-no-repeat
          bg-center
        "
      ></div>
    </div>
  );
};

export default welcomepage;