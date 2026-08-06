import axios from "axios";
import React, { useState } from "react";
import balance from "./balance";

const withdrawal = () => {
  const [amount, setamount] = useState();

  const withdrawalmoney = async () => {
    const user = JSON.parse(localStorage.getItem("data"));
    const data = user.user;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/bank/withdrawal`,
        {
          userid: data._id,
          amount: amount,
        }
      );

      alert("payment withdrawal successfully");

      window.location.reload();
    } catch (error) {
      alert("Insufficient balance");
      console.log(error.message);
    }
  };

  return (
    <div className="w-full flex justify-center flex-col items-center pb-8 lg:pb-0">

      <h1 className="font-bold text-3xl lg:text-5xl text-center">
        Withdrawal Money
      </h1>

      <input
        type="number"
        placeholder="Enter Amount"
        className="h-10 w-full max-w-sm lg:w-90 bg-sky-100 border-2 p-6 my-8 rounded-3xl"
        onChange={(e) => {
          setamount(e.target.value);
        }}
      />

      <button
        className="border-2 border-black rounded-3xl h-13 w-full max-w-sm lg:w-90 bg-sky-100 text-sky-800 text-lg lg:text-2xl font-bold hover:bg-sky-800 hover:text-white"
        onClick={withdrawalmoney}
      >
        Withdrawal Money
      </button>

    </div>
  );
};

export default withdrawal;