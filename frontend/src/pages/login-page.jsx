import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import createaccount from "./createaccount";

const loginpage = () => {
  const [identifire, setidentifire] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const req = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/banking/login`, {
        identifire: identifire,
        password: password,
      });

      console.log(req.data);

      // backend se data ko local storage me save krega
      if (req.data.success) {
        localStorage.setItem("data", JSON.stringify(req.data));
      }
      navigate("/dashboard");
    } catch (error) {
      alert("invalid username and password");
      console.log(error);
    }
  };

  return (
    <div className='h-screen w-full bg-[url("./assest/login-page.jpg")] bg-cover flex justify-end  items-center text-white'>
      <div className="h-100 w-150 bg-transparent border-4 border-sky-800  rounded-2xl mr-10 flex flex-col items-center justify-center">
        <h1 className="text-4xl mb-5 text-sky-800 font-bold">login</h1>
        <div>
          <form
            onSubmit={(e) => {
              login(e);
            }}
            className="flex flex-col items-center justify-center gap-5"
          >
            <input
              type="text"
              placeholder="Username/Email/Phone no."
              value={identifire}
              className="bg-transparent border-2 border-sky-800 h-10 w-80 rounded-3xl text-center placeholder-sky-800"
              onChange={(e) => {
                setidentifire(e.target.value);
              }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              className="bg-transparent border-2 border-sky-800 h-10 w-80 rounded-3xl text-center placeholder-sky-800"
              onChange={(e) => {
                setpassword(e.target.value);
              }}
            />

            <button className="bg-transparent border-2 border-sky-800 h-10 w-80 rounded-3xl text-center text-sky-800">
              login
            </button>
          </form>
          <p className="text-right my-3 font-bold text-sky-800">
            Not registered ?<Link to={"/createaccount"}>Create an Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default loginpage;
