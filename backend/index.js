require("dotenv").config() 
const express = require("express");
const databaseconnection = require("./database/connectingdatabase.js");
const formRouter = require("./pages/form.js");
const loginRouter = require("./pages/login.js");
const Money = require("./pages/money.js");
const cors = require("cors");

const app = express();

// middleoware lgaya hai taki jo data ko read krne ke liye
app.use(express.json());
app.use(cors());

// databasa call ho rha hai
databaseconnection();

// api use kr rha hai jo dusri file me create hai
app.use("/form", formRouter);
app.use("/banking", loginRouter);
app.use("/bank", Money);

const PORT = process.env.PORT 

app.listen(PORT, () => {
  console.log(`server is runing port no ${PORT}`);
});
