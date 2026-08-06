import React from "react";
import { Link } from "react-router-dom";

const sidebar = () => {
  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex h-153 w-50 flex-col justify-around items-center border-r-2">
        <Link
          to="paymenttransfer"
          className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800"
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
          className="h-10 w-50 bg-sky-100 text-center pt-2 text-sky-800 mr-3 font-bold rounded-xl hover:bg-sky-800 hover:text-sky-100 active:bg-sky-100 active:text-sky-800"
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

      {/* Mobile Sidebar */}
      <div className="lg:hidden w-full px-3 py-4">
        <div className="flex flex-col gap-3">

          <Link
            to="paymenttransfer"
            className="w-full bg-sky-100 text-sky-800 font-bold text-center py-3 rounded-xl hover:bg-sky-800 hover:text-white"
          >
            Payment Transfer
          </Link>

          <Link
            to="payanyone"
            className="w-full bg-sky-100 text-sky-800 font-bold text-center py-3 rounded-xl hover:bg-sky-800 hover:text-white"
          >
            Pay with Phone No
          </Link>

          <Link
            to="addmoney"
            className="w-full bg-sky-100 text-sky-800 font-bold text-center py-3 rounded-xl hover:bg-sky-800 hover:text-white"
          >
            Add Money
          </Link>

          <Link
            to="withdrawal"
            className="w-full bg-sky-100 text-sky-800 font-bold text-center py-3 rounded-xl hover:bg-sky-800 hover:text-white"
          >
            Withdrawal
          </Link>

          <Link
            to="transactions"
            className="w-full bg-sky-100 text-sky-800 font-bold text-center py-3 rounded-xl hover:bg-sky-800 hover:text-white"
          >
            Transactions
          </Link>

          <Link
            to="balance"
            className="w-full bg-sky-100 text-sky-800 font-bold text-center py-3 rounded-xl hover:bg-sky-800 hover:text-white"
          >
            Balance
          </Link>

        </div>

        {/* Black line after sidebar */}
        <hr className="border-t-2 border-black mt-5" />
      </div>
    </>
  );
};

export default sidebar;