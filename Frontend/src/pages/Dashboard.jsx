import React, { useEffect, useState } from 'react'
import sideBarImage from "../assets/sidebarimg.jpg"
import homeIcon from "../assets/homeicon.png"
import userIcon2 from "../assets/usericon2.png"
import dataIcon from "../assets/dataicon.png"
import searchIcon from "../assets/search.png"
import personIcon from "../assets/person.png"
import addIcon from "../assets/add.png"
import { Bar } from 'react-chartjs-2'; 
import { Link } from 'react-router-dom'
import currencyIcon from "../assets/currency.png"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import axios from "axios"
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
const Dashboard = () => {
  const [userName,setUserName]=useState('');
  const [expense,setExpense]=useState('');
  const [income,setIncome]=useState('');
  const[savings,setSavings]=useState('');
  const [expenseByDay, setExpenseByDay] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [incomeByDay, setIncomeByDay] = useState([0, 0, 0, 0, 0, 0, 0]);

  const getUserName=async()=>{
    const resp=await axios.get("http://localhost:3000/auth/me", {
  withCredentials: true 
});


    console.log(resp.data.msg);
    setUserName(resp.data.msg.name);
  }
const getExpenseDetails=async()=>{
  const resp=await axios.post("http://localhost:3002/api/analytics/recalculate",
    {},
    {
    withCredentials:true
    }

  )
  console.log(resp.data.data.weeklyExpense);
  setExpense(resp.data.data.weeklyExpense);
  setExpenseByDay(resp.data.data.expenseByDay);
  setIncome(resp.data.data.totalIncome);
  setIncomeByDay(resp.data.data.incomeByDay);
  setSavings(resp.data.data.monthlyTrends[0].savings);
  console.log(resp.data.data.monthlyTrends);
}
  useEffect(()=>{
   getUserName();
   getExpenseDetails();
  },[])

   const chartData = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Weekly Expense',
        data: expenseByDay.length === 7 ? expenseByDay : [0, 0, 0, 0, 0, 0, 0],
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        borderColor: 'rgb(255, 99, 132)',
        borderWidth: 1,
      },
    ],
  };
    
const incomeChartData = {
  labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  datasets: [
    {
      label: 'Weekly Income',
      data: incomeByDay.length === 7 ? incomeByDay : [0, 0, 0, 0, 0, 0, 0],
      backgroundColor: 'rgba(54, 162, 235, 0.5)',
      borderColor: 'rgb(54, 162, 235)',
      borderWidth: 1,
    },
  ],
};

const incomeChartOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: true },
  },
  scales: {
    y: { beginAtZero: true },
  },
};
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <div className='bg-blue-200 w-full h-screen '>
      <div className=' h-full'>
        <div className='flex items-center'>
          <div className='w-[120px] ml-10 mr-5   mt-8 ' >
           <div className='bg-white h-[525px] flex justify-around items-center flex-col rounded-4xl shadow-2xl drop-shadow-2xl'>
            <div>
            <img className='w-[60px]  rounded-2xl' src={sideBarImage} alt="" />
            </div>
            <div className='flex flex-col justify-center items-center mb-35'>
              <button  className=''><Link to={"/"}><img className='w-[54px] mb-3' src={homeIcon} alt="" /></Link></button>
              <button> <img className='w-[22px] mb-3' src={userIcon2} alt="" /></button>
              <button>
            <Link to={"/expense"}> <img className="w-[22px] mb-3 mt-3" src={addIcon} alt="" /></Link>
          </button>
           
              <button className=' p-2'> <img className='w-[36px]  bg-amber-400 p-1' src={dataIcon} alt="" /></button>
              <button>
            <Link to={"/showexpense"}> <img className="w-[22px] mb-3 mt-3" src={currencyIcon} alt="" /></Link>
          </button>
            </div>
           </div>
          </div>
          <div className="w-[calc(100%-120px)]  h-[525px] mt-8">
            <div className='w-full  flex p-4  items-center justify-center'>
              <div className='mr-20 w-[35%] '>
              <h1 className='text-3xl font-bold'>Overview</h1>
              </div>
               
              <div className='w-[35%]  flex mr-5 ' >
                <div className='border-2 border-black p-2 rounded-2xl w-[200px]  flex items-center justify-around bg-white'>
                <img className='w-[20px]' src={searchIcon} alt="" />
                <p className='text-gray-400'>Search something</p>
                </div>
                
              </div>
             <div className='w-[35%] flex justify-center items-center ' >
              <span>Hello,{userName} </span>
                <img className='w-[40px] rounded-4xl' src={personIcon} alt="" />
              </div>
            </div>
            
            
             <div className='flex'>

              <div className=' rounded-4xl w-[32%] p-6 m-3 bg-white shadow-2xl drop-shadow-2xl'>
                <div >

                  <h2 className='text-xl font-bold'>Expense </h2>
                </div>
                <div>
                  <h3 className='font-bold'>$ {expense} <span className='text-sm font-light text-gray-600'>on this week</span></h3>
                </div>
                <div style={{ height: '120px' }}> {/* ✅ Fixed chart height */}
                  <Bar data={chartData} options={chartOptions} />
                </div>
              </div>


              <div className='rounded-4xl w-[32%] p-6 m-3 bg-white shadow-2xl drop-shadow-2xl'>
                 <div>
                  <h2 className='text-xl font-bold'>Income</h2>
                </div>
                <div>
                  <h3 className='font-bold' >$ {income} <span className='text-sm font-light text-gray-600'>in this month</span></h3>
                </div>
                <div style={{ height: '120px' }}>
  <Bar data={incomeChartData} options={incomeChartOptions} />
</div>
              </div>


              <div className='rounded-4xl w-[32%] p-6 m-3 bg-white shadow-2xl drop-shadow-2xl'>
                
                <div>
                  <div>
                  <h2 className='text-xl font-bold'>Savings</h2>
                </div>
                  <div>
                    <h3 className={savings<0?"text-red-500 font-bold":"text-green-500 font-bold" }>$ {savings}</h3>
                  </div>
                {savings<0?<div>
                  
                  <h4 className='font-bold pt-3'>Savings tip</h4>
                  <p >Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui quaerat odio ut ex itaque aut tempora, dolot.</p>
                 </div>:null
}
                </div>
              </div>



             </div>
             {/* <div id="add">
              <div>
                <h3>aDD</h3>
              </div>
             </div>
               <div>
             <div id='latest transations'>
              <div>
                <div>
                <h2>Latest transaction</h2>
                </div>
                <div>
                  <h1> Latest transactions</h1>
                </div>
              </div>
             </div>

             <div>
              <div>
                <h3>Statsitics by category</h3>
              </div>
             </div>
             </div> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard