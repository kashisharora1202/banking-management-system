import axios from "axios";
import React from "react";
import { useState } from "react";
import balance from "./balance";

const add = () => {
  const [amount, setamount] = useState();

  const user = JSON.parse(localStorage.getItem("data"));
  console.log(user);
  console.log(user.user._id);

  const addmoney = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/bank/addmoney`,
        {
          userid: user.user._id,
          amount: amount,
        }
      );

      alert("payment Credit");
      window.location.reload();
    } catch (error) {
      alert("Enter Amount");
      console.log(error, error.message);
    }
  };

  return (
    <div className="w-full flex flex-col justify-center items-center px-4 py-6">
      <h1 className="font-bold text-3xl lg:text-6xl text-center mb-8">
        Add Money
      </h1>

      <input
        type="number"
        placeholder="Enter Amount"
        className="h-12 w-full max-w-md lg:max-w-none lg:w-90 bg-sky-100 border-2 rounded-3xl px-5 mb-6"
        onChange={(e) => {
          setamount(e.target.value);
        }}
      />

      <button
        onClick={addmoney}
        className="h-12 w-full max-w-md lg:max-w-none lg:w-90 border-2 border-black rounded-3xl bg-sky-100 text-sky-800 text-lg lg:text-2xl font-bold hover:bg-sky-800 hover:text-white transition"
      >
        Add Money
      </button>
    </div>
  );
};

export default add;