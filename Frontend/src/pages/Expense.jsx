import React, { useState } from 'react'
import axios from 'axios'
import sideBarImage from "../assets/sidebarimg.jpg"
import homeIcon from "../assets/homeicon.png"
import userIcon2 from "../assets/usericon2.png"
import dataIcon from "../assets/dataicon.png"
import addIcon from "../assets/add.png"
import { Link } from 'react-router-dom'
import currencyIcon from "../assets/currency.png"
 import { ToastContainer, toast } from 'react-toastify';
const Expense = () => {
    const [expenseDetails,setExpenseDetails]=useState({
        title:"",
        amount:0,
        type:"",
        category:"",
        description:"",
        date:"",
        paymentMethod:""
    })
   const handleSubmit=(e)=>{
    e.preventDefault();
    sendData();
   }
   const sendData=async()=>{
    try{
    const resp=await axios.post("http://localhost:3001/api/addexpense",
        expenseDetails,
        {
            withCredentials:true,
            headers:{
                 'Content-Type': 'application/json'
            }
        }
    )
     toast.success(`Successfully added ${expenseDetails.type=="income"?"income":"expense"}`);
}catch(err){
    console.log(err);
    toast.error(`Error while adding ${expenseDetails.type=="income"?"income":"expense"}. Check empty fields`)
}
    
   }
  return (
    
    <div className='flex bg-blue-200 w-full h-ful   '>
          <div className="w-[120px] ml-10 mr-5 mt-8">
      <div className="bg-white h-[525px] flex justify-around items-center flex-col rounded-4xl">
        <div>
          <img className="w-[60px] rounded-2xl" src={sideBarImage} alt="" />
        </div>
        <div className="flex flex-col justify-center items-center mb-35">
            <button  className=''><Link to={"/"}><img className='w-[54px] mb-3' src={homeIcon} alt="" /></Link></button>
          <button>
            <img className="w-[22px] mb-3" src={userIcon2} alt="" />
          </button>
          <button>
             <img className="w-[22px] mb-3 mt-3 bg-amber-400" src={addIcon} alt="" />
          </button>
          <button className="p-2">
           <Link to={"/dashboard"}> <img
              className="w-[36px]  p-1"
              src={dataIcon}
              alt=""
            />
            </Link>
          </button>
           <button>
                      <Link to={"/showexpense"}> <img className="w-[22px] mb-3 mt-3" src={currencyIcon} alt="" /></Link>
                    </button>
        </div>
      </div>
    </div>
        <div className='m-auto w-[calc(100%-50%)]  h-full p-1 ' >
            <div className='flex  m-5 ml-20'>
                <h1 className='text-2xl font-bold'>Add Expense and Income</h1>
            </div>
            <div className='flex items-center '>
         <div>
            <form onSubmit={handleSubmit}>
                <div className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 m-4  text-lg font-bold '>
            <input className='placeholder-gray-500/70 text-black w-full' type="text" placeholder='Enter Title of your Expense' 
            value={expenseDetails.title}
            onChange={(e)=>{setExpenseDetails({...expenseDetails,title:e.target.value})}}
            />
            </div>
            <div className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30  m-4 text-lg font-bold text-blue-950' >
            <label className='text-gray-500/70'>Add Amount</label>
            <input className='w-full' type="number" placeholder='Enter Amount' 
            value={expenseDetails.amount}
            onChange={(e)=>{setExpenseDetails({...expenseDetails,amount:e.target.value})}}
            />
            </div>
           <div  className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 m-4 text-lg font-bold '>
                <label className='text-gray-500/70'>Income</label>
            <input type="radio" value='income' name='type'
            checked={expenseDetails.type === "income"}
            onChange={(e)=>{setExpenseDetails({...expenseDetails,type:e.target.value})}}
            />
            <br/>
            <label className='text-gray-500/70'>Expense</label>
            <input type="radio" value="expense" name='type' 
             checked={expenseDetails.type === "expense"}
            onChange={(e)=>{setExpenseDetails({...expenseDetails,type:e.target.value})}}
            />
            </div>
            <div className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 m-4 text-lg font-bold text-stone-800'>
               
            <label className='text-gray-500/70'>Select your catgeory</label>
            <select className='pl-32 text-right' name="category" id="category"
            value={expenseDetails.category}
            onChange={(e)=>{setExpenseDetails({...expenseDetails,category:e.target.value})}}
            >
  <optgroup  label="Expense Categories">
    <option value="Food">Food</option>
    <option value="Transport">Transport</option>
    <option value="Health">Health</option>
    <option value="Shopping">Shopping</option>
    <option value="Bills">Bills</option>
    <option value="Education">Education</option>
    <option value="Entertainment">Entertainment</option>
  </optgroup>

  <optgroup label="Income Categories">
    <option value="Salary">Salary</option>
    <option value="Freelance">Freelance</option>
    <option value="Investment">Investment</option>
    <option value="Gift">Gift</option>
  </optgroup>
</select>

            </div>
           <div className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 m-4 text-lg font-bold'>
           <textarea className='placeholder-gray-500/70 text-black w-full overflow-hidden' name="description" id="decscription" placeholder='Enter Description 
           
           '
           value={expenseDetails.description}
           onChange={(e)=>{setExpenseDetails({...expenseDetails,description:e.target.value})}}
           >
            
           </textarea>
            </div>
            <div className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 m-4 text-lg font-bold'>
            
                <input className=' w-full' type="date" name="date" id="date" 
                value={expenseDetails.date}
                onChange={(e)=>{setExpenseDetails({...expenseDetails,date:e.target.value})}}
                />
            </div>
            <div className='rounded-2xl p-2 drop-shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 m-4 text-lg font-bold text-gray-600'>
                <select className='w-full' name="paymentMethod" id="paymentMethod" 
                value={expenseDetails.paymentMethod}
                onChange={(e)=>{setExpenseDetails({...expenseDetails,paymentMethod:e.target.value})}}
                >
                  <option >Select</option>
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="Bank Transfer">Bank Tranfer</option>
                </select>
            </div>
            <div className='flex justify-center'>
            <button className=' p-2 shadow-2xl rounded-4xl bg-blue-600 text-white cursor-pointer' type="submit">Add {expenseDetails.type=="income"?"income":"expense"}</button>
            </div>
            </form>
         </div>
        </div>
    </div>
    <ToastContainer position="top-center" />
    </div>
    
  )
}

export default Expense