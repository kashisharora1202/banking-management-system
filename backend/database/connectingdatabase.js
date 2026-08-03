const mongoose = require("mongoose");

const databaseconnection = ()=>{
   mongoose.connect(process.env.MONGO_URI)
   .then(()=>{
    console.log("Database connected ")
   }) 
   .catch((error)=>{
    console.log(error);
   })
}
 
module.exports=databaseconnection;