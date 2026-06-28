const TransactionList=({transactions,deleteTransaction})=>{

   
   if (transactions.length===0){
   
   return(
         <p className='text-center mt-8 text-gray-500'>"No transaction yet"</p>
   )

};
return(
   <div className='mt-6'>
     {transactions.map((t)=>(
<div key={t.id}

    className=' bg-white border border-slate-200 p-3 rounded-lg mb-2 
    flex justify-between hover:shadow-md transition'>

   <span>{t.desc}</span>
   <span className={t.amount>=0? "text-green-600 font-bold":"text-red-500 font-bold"}>
      {t.amount}

   </span>
   <button onClick={()=>deleteTransaction(t.id)} 
      className='text-red-500 font-bold hover:text-red-700'>Delete</button>

</div>
     ))
     }
   </div>
)

};
 
export default TransactionList;