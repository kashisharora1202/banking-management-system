const express = require("express");
const router = express.Router();
const SchemaModel = require("../database/schema.js");
const cors = require("cors");
const TransactionModel = require("../database/transaction.js");

router.use(cors());
                                               // balance api

router.get("/balance/:id", async (req, res) => {
  try {
    const balance = await SchemaModel.findById(req.params.id);
    res.status(201).json({ balance: balance.balance });
  } catch (error) {
    res.status(500).json({ message: "error", error: error.message });
  }
});

                                                 // add money api

router.post("/addmoney", async (req, res) => {
  try {
    const { userid, amount } = req.body;

    console.log("req", req.body);

    const user = await SchemaModel.findById(userid);
    user.balance = user.balance + Number(amount);

    await user.save();

    //    transaction create hogi

    await TransactionModel.create({
      userid: userid,
      type: "Deposit",
      amount: amount,
    });

    res.status(200).json({
      message: "done",
      balance: user.balance,
    });
  } catch (error) {
    res.status(500).json({
      message: "error",
      error: error.message,
    });
  }
});

                                                  // withdrawal money api

router.post("/withdrawal", async (req, res) => {
  try {
    const { userid, amount } = req.body;

    const user = await SchemaModel.findById(userid);

    if (!amount || amount <= 0) {
      return res.status(404).json({ message: "Please Enter Valid Amount" });
    }

    if (user.balance < amount) {
      return res.status(404).json({ message: "Insufficient balance" });
    }

    user.balance = user.balance - Number(amount);

    await user.save();

    //    transaction create hogi

    await TransactionModel.create({
      userid: userid,
      type: "Withdrawal",
      amount: amount,
    });

    res.status(200).json({
      message: "Payment Withdrawal Successfully",
      balance: user.balance,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "error", error: error.message });
  }
});

                                                  // transaction Api

router.get("/transaction/:id", async (req, res) => {
  try {
    const data = await TransactionModel.find({
      userid: req.params.id,
    }).sort({ date: -1 }); //first in last out mtlb jo baad me aayega wo uper rhega

    res.status(200).json(data);
  } catch (error) {
    console.log(error.message);
  }
});

                                                   // payment transfer api

router.post("/paymenttransfer", async (req, res) => {
  const { accountno, username, amount, senderid } = req.body;

  const receiver = await SchemaModel.findOne({
    accountno: accountno,
    username: username,
  });

  const sender = await SchemaModel.findById(senderid);

  if (sender.balance < amount) {
    return res.status(404).JSON({ message: "insufficient balance" });
  }
  if (amount == 0 && amount<=0 && !amount) {
    return res.status(404).JSON({ message: "enter value" });
  }

  sender.balance = sender.balance - Number(amount);
  receiver.balance = receiver.balance + Number(amount);

  await sender.save();
  await receiver.save();

  // transaction create hogi sender wali
  await TransactionModel.create({
    userid: senderid,
    type: "Debit",
    amount: amount,
  });

  // transaction create hogi receive ki
  await TransactionModel.create({
    userid: receiver._id,
    type: "Credit",
    amount: amount,
  });

  res.status(200).json({
    message: "Payment Withdrawal Successfully",
  });
});

// pay with phone number block
                                                      // get phone no and money transfer api

router.get("/getphoneno/:phoneno", async (req, res) => {
  try {
    const user = await SchemaModel.findOne({
      phoneno: req.params.phoneno,
    });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json({
      success: true,
      username: user.username,
      accountno: user.accountno,
      userid: user._id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "user not found",
      error: error.message,
    });
  }
});

router.post("/phonetransfer", async (req, res) => {
  const { senderid, receiveraccount, amount } = req.body;
  console.log(req.body);
  try {
    const sender = await SchemaModel.findOne({ _id: senderid });
    const receiver = await SchemaModel.findOne({ accountno: receiveraccount });

    console.log("sender", sender);
    console.log("receiver", receiver);

    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    if (sender.balance < amount) {
      return res.status(404).json({ message: "insufficient balance" });
    }
    if (amount == 0 && amount<=0 && !amount) {
    return res.status(404).JSON({ message: "enter value" });
  }

    sender.balance = sender.balance - amount;
    receiver.balance = receiver.balance + amount;

    await sender.save();
    await receiver.save();

    res.status(200).json({ success: true, message: "payment successful" });

    // transaction create hogi sender wali
    await TransactionModel.create({
      userid: senderid,
      type: "Debit",
      amount: amount,
    });

    // transaction create hogi receive ki
    await TransactionModel.create({
      userid: receiver._id,
      type: "Credit",
      amount: amount,
    });
  } catch (error) {
    // alert("Transaction Failed")
    res.status(500).json({ message: "error", error: error.message });
  }
});

module.exports = router;
