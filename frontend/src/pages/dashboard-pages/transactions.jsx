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
    <div className="w-full h-150  flex  flex-col items-center overflow-y-scroll no-scrollbar">
      <h1 className="font-bold text-5xl mb-5">Transactions History</h1>
      <div className="flex text-2xl w-full  items-center justify-center ">
        <p className="border-2 w-100  text-center text-2xl font-bold">
          Transaction Type
        </p>
        <p className="border-2 w-100  text-center text-2xl font-bold">Rs.</p>
        <p className="border-2 w-100  text-center text-2xl font-bold">
          Date , Time
        </p>
      </div>
      {transaction.map((e) => {
        return (
          <div
            className="flex text-2xl w-full  items-center justify-center "
            key={e._id}
          >
            <p className="border-2 w-100  text-center">{e.type}</p>
            <p className="border-2 w-100 text-center">{e.amount}</p>
            <p className="border-2 w-100 text-center">
              {new Date(e.date).toLocaleString()}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default transactions;
