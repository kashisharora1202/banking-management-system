import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import createaccount from "./createaccount";

const loginpage = () => {
  const [identifire, setidentifire] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setloading] = useState(false);

  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      setloading(true)
      const req = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/banking/login`,
        {
          identifire: identifire,
          password: password,
        }
      );

      console.log(req.data);

      if (req.data.success) {
        localStorage.setItem("data", JSON.stringify(req.data));
      }

      navigate("/dashboard");
    }
     catch (error) {
      alert("invalid username and password");
      console.log(error);
    }
    finally{
      setloading(false)
    }
  };

  return (
    <div
      className='min-h-screen w-full bg-[url("./assest/login-page.jpg")] bg-cover bg-center flex items-center justify-center lg:justify-end px-4'
    >
      <div className="w-full max-w-md lg:max-w-lg border-4 border-white  rounded-2xl bg-transparent p-6 sm:p-8 lg:mr-10 flex flex-col items-center justify-center">
        <h1 className="text-3xl lg:text-4xl mb-6 text-white font-bold">
          Login
        </h1>

        <div className="w-full max-w-sm">
          <form
            onSubmit={(e) => {
              login(e);
            }}
            className="flex flex-col gap-5"
          >
            <input
              type="text"
              placeholder="Username / Email / Phone no."
              value={identifire}
              className="w-full h-11 bg-transparent border-2 text-white border-white rounded-full text-center placeholder-white   outline-none"
              onChange={(e) => {
                setidentifire(e.target.value);
              }}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              className="w-full h-11 bg-transparent text-white border-2 border-white rounded-full text-center placeholder-white outline-none "
              onChange={(e) => {
                setpassword(e.target.value);
              }}
            />

            <button type="submit"
                    disabled={loading}
                    className="w-full h-11 bg-transparent border-2 border-white rounded-full text-white font-semibold hover:bg-sky-800 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
>
                     {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center lg:text-right mt-5 text-white font-semibold text-sm lg:mr-15">
            Not registered?{" "}
            <Link
              to={"/createaccount"}
              className="underline hover:text-sky-600"
            >
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default loginpage;