import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'
import sideBarImage from "../assets/sidebarimg.jpg"
import homeIcon from "../assets/homeicon.png"
import userIcon2 from "../assets/usericon2.png"
import dataIcon from "../assets/dataicon.png"

import addIcon from "../assets/add.png"

import currencyIcon from "../assets/currency.png"
const ShowExpenses = () => {
    const [expenses,setExpenses]=useState([])
   const [filterType, setFilterType] = useState("all");
   const [updateExpensevar,setUpdateExpense]=useState("");
   const getExpenses=async()=>{
    try{
        const resp=await axios.get("http://localhost:3001/api/getmyexpense",
            {
                withCredentials:true
            }
        );
        console.log(resp.data.data[0].amount);
        setExpenses(resp.data.data);

    }catch(err){
console.log(err);
  
    }
   }
    useEffect(()=>{
        getExpenses();
    },[])
  const deleteExpense= async (_id)=>{
  try{
    await axios.delete(`http://localhost:3001/api/deleteexpense/${_id}`,{
        withCredentials:true
    })
     const newxpenses =expenses.filter((item)=>{
        return item._id!==_id;
        
     })
     setExpenses(newxpenses);
    }catch(err){
  console.log(err);
    }
  }

  const updateExpense=async(_id)=>{
         
  }
  
  return (
    <div>
        <div>
            <div className='flex bg-blue-200 w-full  min-h-screen  '>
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
             <Link to={"/expense"}><img className="w-[22px] mb-3 mt-3 " src={addIcon} alt="" /></Link>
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
                      <Link to={"/showexpense"}> <img className="w-[22px] mb-3 mt-3 bg-amber-400" src={currencyIcon} alt="" /></Link>
                    </button>
        
        </div>
      </div>
    </div>


                <div className='w-[calc(100%-10%)]   p-1 scroll-auto overflow-scroll ' >
                    <div  className={`bg-blue-500/80 text-white w-full  p-6   `}>
                  
                    <div className='flex  justify-center items-center'>
                <h1 className='text-2xl font-bold pt-5 '><span className='bg-gradient-to-b from-red-800 via-red-600 to-red-600 text-transparent bg-clip-text'>Expenses</span> and <span className='bg-gradient-to-b from-green-600 via-green-300/80 to-green-200/40 text-transparent bg-clip-text'>Income</span></h1>
            </div>
             <div className="flex gap-4 justify-center m-6">
                <button
                  onClick={() => setFilterType("all")}
                  className={`p-2 rounded-lg ${filterType === "all" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterType("income")}
                  className={`p-2 rounded-lg ${filterType === "income" ? "bg-green-500 text-white" : "bg-gray-200"}`}
                >
                  Income
                </button>
                <button
                  onClick={() => setFilterType("expense")}
                  className={`p-2 rounded-lg ${filterType === "expense" ? "bg-red-500 text-white" : "bg-gray-200"}`}
                >
                  Expense
                </button>
              </div>
            <div className='flex flex-wrap items-center justify-center'>
             {expenses
             .filter(item => filterType === "all" || item.type === filterType)
             .map((item,key)=>(
                
                <div onClick={()=>{deleteExpense(item._id)}} key={key} className={`cursor-pointer p-4 m-4 backdrop-blur-md bg-white/10 border border-white/30 w-[400px]`}>
                    
                    <h1 className={`${item.type=="income"?" bg-gradient-to-b from-green-600 via-green-300/80 to-green-200/40 text-transparent bg-clip-text":" bg-gradient-to-b from-red-800 via-red-600 to-red-600 text-transparent bg-clip-text"} font-bold text-2xl capitalize`}>{item.title}</h1>
                    <p>{item.amount}</p>
                    
                    <p className={`${item.type=="income"?" bg-gradient-to-b from-green-600 via-green-300/80 to-green-200/40 text-transparent bg-clip-text":" bg-gradient-to-b from-red-800 via-red-600 to-red-600/40 text-transparent bg-clip-text"} capitalize`}>{item.type}</p>
                </div>
                
             ))}
            </div>
            
                </div>
                
            </div>
        </div>
        </div>
    </div>
  )
}

export default ShowExpenses