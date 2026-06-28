import { useState } from "react";


const TransactionInput=({addTransacton})=>{

   const [error,setError]=useState("");

   const [desc,setDesc]=useState("");
   const [amount,setAmount]=useState("");

    const handleDesc=(e)=>{
      setDesc(e.target.value);
    };
    const handleAmount=(e)=>{
      setAmount(e.target.value);
    };
    const handleClick=()=>{
      if(!amount||!desc){
         setError("please enter both description and amount");
         return;

      } 
      setError("");

      addTransacton({
         id:Date.now(),
         desc,
         amount:Number(amount),
      });
      setDesc("");
      setAmount("");
   
    }
   return(
      <div className='bg-white border border-slate-200 rounded-xl shadow-sm p-4 mt-6'>
         
            <input type='text' placeholder='Enter description'value={desc} onChange={handleDesc}
            className='w-full mb--3 p-2 border border-slate-200 rounded-lg outline-none focus:border-green-600'
            />
             <input type='number' placeholder='Enter amount' value={amount} onChange={handleAmount}
            className='w-full  mb-3 p-2 border border-slate-200 rounded-lg outline-none focus:border-green-600'
            />
            {error && (
               <p className='text-red-500 text-sm mb-2'>{error}</p>
            )}
            <button className=' w-full text-white py-2  bg-green-500 
            hover:bg-green-600 rounded-lg transition duration-300' onClick={handleClick} >
               Add Transaction</button>
         
      </div>
   )
};




export default TransactionInput;
