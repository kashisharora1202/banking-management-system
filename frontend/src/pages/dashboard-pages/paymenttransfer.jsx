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
        }
      );

      alert("payment done Successfully");
      // alert(res.data.message);
    } catch (error) {
      alert("Transaction Failed");
      console.log(error.message);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-6 ">

      <h1 className="font-bold text-3xl lg:text-5xl text-center mb-8">
        Payment Transfer Page
      </h1>

      <form
        onSubmit={formsubmit}
        className="w-full max-w-md lg:max-w-none flex flex-col items-center"
      >
        <input
          type="number"
          placeholder="Receiver Account Number"
          name="accountno"
          className="h-12 w-full lg:w-130 bg-sky-100 border-2 p-4 mb-6 rounded-3xl"
          onChange={inputform}
        />

        <input
          type="text"
          placeholder="Receiver Username"
          name="username"
          className="h-12 w-full lg:w-130 bg-sky-100 border-2 p-4 mb-6 rounded-3xl"
          onChange={inputform}
        />

        <input
          type="number"
          placeholder="Enter Amount"
          name="amount"
          className="h-12 w-full lg:w-130 bg-sky-100 border-2 p-4 mb-8 rounded-3xl"
          onChange={inputform}
        />

        <button className="h-12 w-full lg:w-130 border-2 border-black rounded-3xl bg-sky-100 text-sky-800 text-lg lg:text-2xl font-bold hover:bg-sky-800 hover:text-white transition">
          Send Money
        </button>
      </form>
    </div>
  );
};

export default paymenttransfer;