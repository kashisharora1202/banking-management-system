import React, { useState } from "react";
import axios from "axios"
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
  
  const navigate = useNavigate()

  const datahandler = (e) => {
    setformdata({
      ...formdata,
      [e.target.name]:e.target.value, 
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    try{
      const data = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/form/createaccount`,formdata) 
      navigate("/")
      alert("Account Created")

    }
    catch(error){
      console.log(error)
      alert("Please Enter Your Full Information")
      res.status(500).json({message:"Please Enter Full Information"})

    }
  };

  return (
    <div className="h-fit w-full bg-gradient-to-b from-sky-800 to-sky-300 flex justify-center items-center ">
      <form
        onSubmit={(e) => {
          submit(e);
        }}
        className="h-fit w-200 bg-white border-2 flex flex-col gap-5 p-10  my-10 rounded-3xl"
      >
        <h1 className="text-3xl font-bold text-center">Account opening form</h1>
        <input
          type="text"
          placeholder="Enter your Username"
          name="username"
          className="border-2 rounded-2xl h-10 p-5"
          onChange={datahandler}
        />
        <input
          type="password"
          placeholder="Enter your Password"
          name="password"
          className="border-2 rounded-2xl h-10 p-5"
          onChange={datahandler}
        />
        <input
          type="email"
          placeholder="Enter your email"
          name="email"
          className="border-2 rounded-2xl h-10 p-5"
          onChange={datahandler}
        />
        <input
          type="number"
          placeholder=" +91 Enter your Phone number"
          name="phoneno"
          className="border-2 rounded-2xl h-10 p-5"
          onChange={datahandler}
        />

        <h3 className="text-xl font-bold text-center">
          Choose your Account Type
        </h3>
        <div className="flex justify-around">
          <label>
            <input type="radio" name="account" value="saving account"onChange={datahandler}/>
            Saving Account
          </label>
          <label>
            <input type="radio" name="account" value="current account" onChange={datahandler} />
            Current Account
          </label>
          <label>
            <input type="radio" name="account" value="joint account" onChange={datahandler} />
            Joint Account
          </label>
        </div>

        <input
          type="Text"
          placeholder="Permanent Account Number (PAN)"
          className="border-2 rounded-2xl h-10 p-5"
          name="pan"
          onChange={datahandler}
        />
        <input
          type="date"
          placeholder="Enter your Date-of-Birth"
          className="border-2 rounded-2xl h-10 p-5"
          name="dob"
          onChange={datahandler}
        />

        <button className="border-2 rounded-2xl h-10 w-70 bg-sky-800 text-white ml-53 text-2xl font-bold">
          Submit
        </button>
      </form>
    </div>
  );
};

export default createaccount;
