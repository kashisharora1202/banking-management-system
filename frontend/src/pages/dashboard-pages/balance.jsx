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
      .get(
        `${import.meta.env.VITE_BACKEND_URL}/bank/balance/${userbalance.user._id}`
      )
      .then((res) => {
        setbalance(res.data.balance);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }, []);

  return (
    <div className="w-full flex justify-center items-center flex-col gap-5 pb-8 lg:pb-0">

      <p className="font-bold text-3xl lg:text-6xl text-center">
        Balance
      </p>

      <div className="border-2 h-28 lg:h-40 w-full max-w-sm lg:w-auto flex justify-center items-center rounded-3xl p-5">

        <h1 className="font-bold text-3xl lg:text-6xl text-center lg:w-55 break-all">
          ₹ {balance}
        </h1>

      </div>

    </div>
  );
};

export default balance;