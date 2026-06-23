import React from "react";
import { Link } from "react-router-dom";

const sidebar = () => {
  return (
    <div className="h-153 w-50  flex flex-col justify-around items-center border-r-2">
      <Link
        to="paymenttransfer"
        className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800 "
      >
        Payment Transfer
      </Link>
      <Link
        to="payanyone"
        className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800"
      >
        Pay with Phone No
      </Link>
      <Link
        to="addmoney"
        className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800 "
      >
        Add Money
      </Link>
      <Link
        to="withdrawal"
        className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800"
      >
        Withdrawal
      </Link>
      <Link
        to="transactions"
        className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800"
      >
        Transactions
      </Link>
      <Link
        to="balance"
        className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800"
      >
        Balance
      </Link>
    </div>
  );
};

export default sidebar;
