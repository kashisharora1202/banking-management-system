import React from "react";
import Loginpage from "./pages/login-page"
import Dashboard from "./pages/dashboard"
import Error from "./pages/404"
import {Routes,Route } from "react-router-dom";
import Createaccount from "./pages/createaccount";
import Paymenttransfer from "./pages/dashboard-pages/paymenttransfer";
import Payanyone from "./pages/dashboard-pages/payanyone";
import Transactions from "./pages/dashboard-pages/transactions";
import Balance from "./pages/dashboard-pages/balance";
import Welcomepage from "./pages/dashboard-pages/welcomepage";
import Addmoney from "./pages/dashboard-pages/addmoney.jsx"
import Withdrawal from "./pages/dashboard-pages/withdrawal.jsx";

const App = () => {
  return (
    <div>
    <Routes>
      <Route path="/" element={<Loginpage />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Welcomepage />} />
         <Route path="paymenttransfer" element={<Paymenttransfer />}/>
         <Route path="payanyone" element={<Payanyone/>}/>
         <Route path="addmoney" element={<Addmoney/>}/>
         <Route path="withdrawal" element={<Withdrawal/>}/>
         <Route path="transactions" element={<Transactions />}/>
         <Route path="balance" element={<Balance />}/>
      </Route>
      <Route path="/createaccount" element={<Createaccount />} />
      <Route path="*" element={<Error />} />

    </Routes>
    </div>
  );
};

export default App;
