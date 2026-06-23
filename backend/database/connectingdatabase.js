const mongoose = require("mongoose");

const databaseconnection = ()=>{
   mongoose.connect("mongodb://localhost:27017/banking")
   .then(()=>{
    console.log("Database connected ")
   }) 
   .catch((error)=>{
    console.log(error);
   })
}
 
module.exports=databaseconnection;