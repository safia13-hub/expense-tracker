
import TransactionInput from "../components/TransactionInput";
import TransactionList from "../components/TransactionList";
import Balance from "../components/Balance";
import { useEffect } from "react";
import { useState } from "react";


const Home=()=>{

const deleteTransaction = (id)=>{
   setTransactions(transactions.filter((t) =>
   t.id !==id));
};

   const[transactions,setTransactions]=useState(()=>{
      const saved = localStorage.getItem("transactions");
      return saved? JSON.parse(saved) : [];
   });

   const addTransacton=(transaction)=>{
      setTransactions([transaction, ...transactions])
   };

   const total = transactions.reduce((acc,curr)=>{
      return acc+curr.amount;
   },0);
   const income = transactions.filter((t)=>t.amount>0)
   .reduce((acc,curr)=> acc+curr.amount,0);

   const expense  = transactions.filter((t)=>t.amount<0)
   .reduce((acc,curr)=> acc+curr.amount,0);

useEffect(()=>{
   localStorage.setItem("transactions",JSON.stringify(transactions));
},[transactions]);


   return(
      <div className=' min-h-screen bg-slate-100  py-10 px-4'>
         <div className='max-w-lg mx-auto'>
            <h1 className='text-3xl font-bold text-center text-slate-800 mb-8'>Expense Tracker</h1>

         </div>
<Balance total={total} income={income} expense={expense}/>
<TransactionInput addTransacton={addTransacton}/>
<TransactionList transactions={transactions} deleteTransaction={deleteTransaction}/>
      </div>
   )
};

export default Home;