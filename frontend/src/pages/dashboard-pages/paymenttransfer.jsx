import React from "react";
import { useState } from "react";
import axios from "axios";

const paymenttransfer = () => {
  const [form, setform] = useState({
    accountno: "",
    username: "",
    amount: "",
  });

  const inputform = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  console.log("form", form);

  const formsubmit = async (e) => {
    e.preventDefault();

    const data = JSON.parse(localStorage.getItem("data"));
    const senderid = data.user._id;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/bank/paymenttransfer`,
        {
          ...form,
          senderid: senderid,
        },
      );
      alert("payment done Successfully");
      // alert(res.data.message);
    } catch (error) {
      alert("Transaction Failed");
      console.log(error.message);
    }
  };

  return (
    <div className="w-full  flex justify-center flex-col items-center">
      <h1 className="font-bold text-5xl">payment transfer page</h1>
      <form onSubmit={formsubmit}>
        <input
          type="number"
          placeholder="Receiver Account Number"
          name="accountno"
          className="h-10 w-130 bg-sky-100 border-2 flex flex-col gap-5 p-6  my-8 rounded-3xl"
          onChange={inputform}
        />
        <input
          type="text"
          placeholder="Receiver Username"
          name="username"
          className="h-10 w-130 bg-sky-100 border-2 flex flex-col gap-5 p-6  my-8 rounded-3xl"
          onChange={inputform}
        />
        <input
          type="number"
          placeholder="Enter Amount"
          name="amount"
          className="h-10 w-130 bg-sky-100 border-2 flex flex-col gap-5 p-6  my-8 rounded-3xl"
          onChange={inputform}
        />

        <button className="border-2 border-black rounded-3xl h-13 w-130 bg-sky-100 text-sky-800 text-2xl  font-bold">
          Send Money
        </button>
      </form>
    </div>
  );
};

export default paymenttransfer;
