import axios from "axios";
import React, { useState } from "react";
import balance from "./balance";

const withdrawal = () => {
  const [amount, setamount] = useState();

  const withdrawalmoney = async () => {
    const user = JSON.parse(localStorage.getItem("data"));
    const data = user.user;

    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/bank/withdrawal`, {
        userid: data._id,
        amount: amount,
      });
      alert("payment withdrawal successfully");

      window.location.reload();
    } catch (error) {
      alert("Insufficient balance");
      console.log(error.message);
    }
  };

  return (
    <div className="w-full  flex justify-center flex-col items-center">
      <h1 className="font-bold text-5xl ">Withdrawal Money</h1>
      <input
        type="number"
        placeholder="Enter Amount"
        className="h-10 w-90 bg-sky-100 border-2 flex flex-col gap-5 p-6  my-8 rounded-3xl"
        onChange={(e) => {
          setamount(e.target.value);
        }}
      />
      <button
        className="border-2 border-black rounded-3xl h-13 w-90 bg-sky-100 text-sky-800 text-2xl  font-bold"
        onClick={withdrawalmoney}
      >
        Withdrawal Money
      </button>
    </div>
  );
};

export default withdrawal;
