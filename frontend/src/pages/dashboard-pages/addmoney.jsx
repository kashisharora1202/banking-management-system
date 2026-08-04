import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import balance from './balance';

const add = () => {
  
  const [amount, setamount] = useState();

  const user = JSON.parse(localStorage.getItem("data"))
  console.log(user)
  console.log(user.user._id)

  const addmoney = async ()=>{

    try{
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/bank/addmoney`,{
        userid:user.user._id,
        amount:amount
      });

      
      alert("payment Credit")
      window.location.reload();
    
    }
    catch(error){
      alert("Enter Amount")
      console.log( error,error.message)
    }
  }

  return (
    <div className='w-full  flex justify-center flex-col items-center'>
      <h1 className='font-bold text-6xl'>Add Money</h1>

      <input type="number" placeholder='Enter Amount'
      className='h-10 w-90 bg-sky-100 border-2 flex flex-col gap-5 p-6  my-8 rounded-3xl' 
      onChange={(e)=>{
        setamount(e.target.value)
      }}/>

      <button onClick={addmoney} 
      className="border-2 border-black rounded-3xl h-13 w-90 bg-sky-100 text-sky-800 text-2xl  font-bold">
      Add Money</button>
    </div>
  )
}

export default add
