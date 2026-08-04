import React from "react";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

const balance = () => {
  const [balance, setbalance] = useState();
  useEffect(() => {
    const userbalance = JSON.parse(localStorage.getItem("data"));

    if (!userbalance) {
      return;
    }

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/bank/balance/${userbalance.user._id}`)
      .then((res) => {
        setbalance(res.data.balance);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }, []);

  return (
    <div className=" w-full flex justify-center items-center flex-col gap-5">
      <p className="font-bold text-6xl">balance</p>
      <div className="border-2 h-40 flex items-center rounded-3xl  p-5">
        <h1 className="font-bold text-6xl w-55">{balance}.00 </h1>
      </div>
    </div>
  );
};

export default balance;
