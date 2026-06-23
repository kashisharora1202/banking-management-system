const express = require("express");
const router = express.Router();
const SchemaModel = require("../database/schema.js");

// post request ki help se user se data liya jayega or database me store kiya jayega

router.post("/createaccount", async (req, res) => {
  try {
    const { username, password, email, phoneno, account, pan, dob } = req.body;
    console.log(req.body);

    // account create hoga
    const data = await SchemaModel.create({
      username: username,
      password: password,
      email: email,
      phoneno: phoneno,
      account: account,
      pan: pan,
      dob: dob,
      accountno: Math.floor(Math.random() * 100000000000),
      balance: 0,
    });

    res.status(201).json({
      message: "Account created",
      data: data,
    });
  } catch (error) {
    res.status(404).json({ message: "error", error: error.message });
  }
});


router.get("/createaccount", async (req, res) => {
  try {
    const user = await SchemaModel.find();

    res.status(200).json({ message: "All users details", user: user });
  } catch (error) {
    res.status(500).json({ message: "error", error: error.message });
  }
});

module.exports = router;
