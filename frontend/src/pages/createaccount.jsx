import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const createaccount = () => {
  const [formdata, setformdata] = useState({
    username: "",
    password: "",
    email: "",
    phoneno: "",
    pan: "",
    dob: "",
  });

  const navigate = useNavigate();

  const datahandler = (e) => {
    setformdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const data = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/form/createaccount`,
        formdata
      );

      navigate("/");
      alert("Account Created");
    } catch (error) {
      console.log(error);
      alert("Please Enter Your Full Information");
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-b   from-sky-800 to-sky-300 flex justify-center items-center px-4 py-8">
      <form
        onSubmit={(e) => submit(e)}
        className="w-full max-w-4xl bg-white border-2 rounded-3xl flex flex-col gap-5 p-5 sm:p-8 lg:p-10"
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-center">
          Account Opening Form
        </h1>

        <input
          type="text"
          placeholder="Enter your Username"
          name="username"
          className="border-2 rounded-2xl h-11 px-4 outline-none"
          onChange={datahandler}
        />

        <input
          type="password"
          placeholder="Enter your Password"
          name="password"
          className="border-2 rounded-2xl h-11 px-4 outline-none"
          onChange={datahandler}
        />

        <input
          type="email"
          placeholder="Enter your Email"
          name="email"
          className="border-2 rounded-2xl h-11 px-4 outline-none"
          onChange={datahandler}
        />

        <input
          type="number"
          placeholder="+91 Enter your Phone Number"
          name="phoneno"
          className="border-2 rounded-2xl h-11 px-4 outline-none"
          onChange={datahandler}
        />

        <h3 className="text-lg lg:text-xl font-bold text-center">
          Choose your Account Type
        </h3>

        <div className="flex flex-col gap-3 lg:flex-row lg:justify-around">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="account"
              value="saving account"
              onChange={datahandler}
            />
            Saving Account
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="account"
              value="current account"
              onChange={datahandler}
            />
            Current Account
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="account"
              value="joint account"
              onChange={datahandler}
            />
            Joint Account
          </label>
        </div>

        <input
          type="text"
          placeholder="Permanent Account Number (PAN)"
          className="border-2 rounded-2xl h-11 px-4 outline-none"
          name="pan"
          onChange={datahandler}
        />

        <input
          type="date"
          className="border-2 rounded-2xl h-11 px-4 outline-none"
          name="dob"
          onChange={datahandler}
        />

        <button className="w-full lg:w-72 h-11 bg-sky-800 text-white rounded-2xl text-lg lg:text-2xl font-bold self-center hover:bg-sky-900 transition">
          Submit
        </button>
      </form>
    </div>
  );
};

export default createaccount;