const mongoose = require("mongoose")

const loginSchema = mongoose.Schema({

    username:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phoneno:{
        type:String,
        required:true
    },
    account:{
        type:String,
        required:true
    },
    pan:{
        type:String,
        required:true
    },
    dob:{
        type:String,
        required:true
    },
    accountno:{
        type:String,
        required:true
    },
    balance:{
        type:Number,
        required:true
    },

})



const SchemaModel = mongoose.model("login",loginSchema);


module.exports=SchemaModel;
