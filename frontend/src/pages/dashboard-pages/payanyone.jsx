import React from "react";
import { useState } from "react";
import axios from "axios";

const payanyone = () => {
  const [phoneno, setphoneno] = useState("");
  const [accountno, setaccountno] = useState("");
  const [username, setusername] = useState("");
  const [amount, setamount] = useState("");

  const finduser = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/bank/getphoneno/${phoneno}`,
      );

      if (res.data.success === true) {
        setusername(res.data.username);
        setaccountno(res.data.accountno);
      } else {
        setusername("user not found");
      }
    } catch (error) {
      alert("user not found");
      console.log(error, error.message);
    }
  };

  const phonetransfer = async () => {
    try {
      const data = JSON.parse(localStorage.getItem("data"));
      const user = data.user;

      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/bank/phonetransfer`,
        {
          senderid: user._id,
          receiveraccount: accountno,
          amount: Number(amount),
        }
      );

      if (res.data.success === true) {
        alert("payment successfully");
        setamount("");
      } else {
        alert("res.data.message");
      }
    } catch (error) {
      alert("Transaction Failed");
      console.log(error, error.message, error.Number);
    }
  };

  return (
    <div className="w-full flex justify-center flex-col items-center pb-8 lg:pb-0">

      <h1 className="font-bold text-3xl lg:text-5xl text-center">
        Pay with Phone Number
      </h1>

      <input
        type="text"
        placeholder="Enter Phone Number"
        className="h-10 w-full max-w-sm lg:w-130 bg-sky-100 border-2 p-6 my-8 rounded-3xl"
        onChange={(e) => {
          setphoneno(e.target.value);
        }}
      />

      <button
        className="border-2 border-black rounded-3xl h-13 w-full max-w-sm lg:w-130 bg-sky-100 text-sky-800 text-lg lg:text-2xl font-bold hover:bg-sky-800 hover:text-white"
        onClick={finduser}
      >
        Search
      </button>

      <div className="text-center mt-5">
        <h3 className="text-lg lg:text-2xl font-bold">
          Username : {username}
        </h3>

        <h3 className="text-lg lg:text-2xl font-bold mt-3">
          Account Number : {accountno}
        </h3>
      </div>

      {accountno && (
        <>
          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            className="h-10 w-full max-w-sm lg:w-130 bg-sky-100 border-2 p-6 my-8 rounded-3xl"
            onChange={(e) => {
              setamount(e.target.value);
            }}
          />

          <button
            className="border-2 border-black rounded-3xl h-13 w-full max-w-sm lg:w-130 bg-sky-100 text-sky-800 text-lg lg:text-2xl font-bold hover:bg-sky-800 hover:text-white"
            onClick={phonetransfer}
          >
            Send Money
          </button>
        </>
      )}
    </div>
  );
};

export default payanyone;