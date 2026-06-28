const Balance=({total, income, expense})=>{
   return(
      <div  className='bg-white border border-slate-200 shadow-md rounded-xl p-4' >
         <p className='text-gray-500 text-center'>Your Balance</p>
         <h2 className='text-2xl font-bold text-center'>${total}</h2>

         <div className='flex gap-4 mt-4'>
            <div className='flex-1 bg-white border border-slate-200 rounded-xl text-center p-4 '>
               <p className='text-gray-500 text-sm'>Income</p>
               <p className='text-green-600 text-2xl font-bold'>${income}</p>
          </div>
          <div className='flex-1 bg-white border border-slate-200  text-center rounded-xl p-4 '>
               <p className='text-gray-500 text-sm'>Expense</p>
               <p className='text-red-500 text-2xl font-bold'>${Math.abs(expense)}</p>
          </div>


         </div>
      </div>

      
   )
};

export default Balance;