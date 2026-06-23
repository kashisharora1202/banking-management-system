const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"login"
    },
    type:{
        type:String
    },
    amount:{
        type:Number,
    },
    date:{
        type:Date,
        default:Date.now
    }
});

const TransactionModel = mongoose.model("Transaction",transactionSchema);

module.exports=TransactionModel