const express = require("express");
const loginRouter = express.Router();
const SchemaModel = require("../database/schema");


loginRouter.post("/login", async (req, res) => {
  try {
    const { identifire, password } = req.body;

    const user = await SchemaModel.findOne({
      $or: [
        { username: identifire },
        { email: identifire },
        { phoneno: identifire },
      ],
    });

    if (!user) {
      return res.status(500).json({ message: "user not found" });
    }
    if (user.password == password) {
      console.log("login successfully");
      
      
      res.status(200).json({ message: "login successfully", success: true, user: user });


    } else {
      console.log("wrong password");
      return res.status(401).json({ message: "wrong password" });
    }

    
  } catch (error) {
    console.log("error:", error);
    return res
      .status(500)
      .json({ message: "internal server error", details: error.message });
  }
});

module.exports = loginRouter;
