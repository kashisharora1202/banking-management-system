import React from "react";
import { data } from "react-router-dom";

const welcomepage = () => {
  const data = localStorage.getItem("data");
  const userdata = JSON.parse(data);
  console.log(userdata);
  return (
    <div className="flex font-bold text-5xl justify-center items-center gap-10 ">
      <div className="flex flex-col justify-center items-center">
        <p className="text-5xl ">
          {" "}
          Welcome{" "}
          <span className="text-red-700 text-6xl italic ">
            {userdata.user.username}
          </span>{" "}
        </p>

        <p className="text-5xl"> in our </p>
        <p className="text-5xl">Banking Management System </p>
      </div>
      <div className='h-100 w-100  bg-[url("./assest/logo.png")] bg-cover'></div>
    </div>
  );
};

export default welcomepage;
