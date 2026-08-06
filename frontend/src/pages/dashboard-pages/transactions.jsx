import axios from "axios";
import React, { useState, useEffect } from "react";

const transactions = () => {
  const [transaction, settransaction] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("data"));
    const data = user.user;

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/bank/transaction/${data._id}`)
      .then((res) => {
        settransaction(res.data);
      })
      .catch((error) => {
        console.log(error.message);
      });
  }, []);

  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:flex w-full h-150 flex-col items-center overflow-y-scroll no-scrollbar">

        <h1 className="font-bold text-5xl mb-5">Transactions History</h1>

        <div className="flex text-2xl w-full items-center justify-center">
          <p className="border-2 w-100 text-center text-2xl font-bold">
            Transaction Type
          </p>
          <p className="border-2 w-100 text-center text-2xl font-bold">
            Rs.
          </p>
          <p className="border-2 w-100 text-center text-2xl font-bold">
            Date , Time
          </p>
        </div>

        {transaction.map((e) => {
          return (
            <div
              className="flex text-2xl w-full items-center justify-center"
              key={e._id}
            >
              <p className="border-2 w-100 text-center">{e.type}</p>
              <p className="border-2 w-100 text-center">{e.amount}</p>
              <p className="border-2 w-100 text-center">
                {new Date(e.date).toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="lg:hidden w-full px-3 pb-6">

        <h1 className="font-bold text-3xl text-center mb-5">
          Transactions History
        </h1>

        <div className="flex flex-col gap-4">
          {transaction.map((e) => {
            return (
              <div
                key={e._id}
                className="bg-sky-100 rounded-2xl border-2 p-4"
              >
                <p>
                  <span className="font-bold">Type :</span> {e.type}
                </p>

                <p className="mt-2">
                  <span className="font-bold">Amount :</span> ₹ {e.amount}
                </p>

                <p className="mt-2 break-words">
                  <span className="font-bold">Date :</span>{" "}
                  {new Date(e.date).toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </>
  );
};

export default transactions;