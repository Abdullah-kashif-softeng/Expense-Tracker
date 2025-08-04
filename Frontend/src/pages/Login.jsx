import React from 'react'
import { useState } from 'react'
import userImage from "../assets/usericon.png"
import { Link ,useNavigate} from 'react-router-dom'
import axios from 'axios'
const Login = ({setuser}) => {
   const navigate = useNavigate();
    const[inputData,setInputData]=useState({
        email:"",
        password:""
    })
    const handleInput = async(e) =>{
        e.preventDefault();
        try{
       const resp=await axios.post("http://localhost:3000/auth/login",
        inputData,
        {
           withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
         
        },
        
      }
       );
       console.log(resp);
       if(resp.data.user){
        setuser(resp.data.user);
    navigate("/dashboard");
       }
        }catch(err){
   console.log(err);
        }
    }
  return (
    <>
      <h1 className=' font-bold text-5xl text-blue-700 text-center mt-5 p-8'><Link to={"/"}>Expeno</Link></h1>
    <div className='w-full h-full flex justify-center items-center flex-col'>
      
        <div className='w-3/12 bg-blue-500 h-6/12 mb-50 text-white '>
         
         <div className='text-white h-full backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl p-8 shadow-2xl flex justify-evenly items-center flex-col '>
        <h3 className='text-2xl font-bold text-center'>Welcome!</h3>
        <h3 className='text-2xl font-bold text-center'>Signin</h3>
            <img className='w-[80px]' src={userImage} alt="" />
            <div className=''>
                <form onSubmit={handleInput} className='flex flex-col'>
                    <input type="email" name='email' placeholder='email' className='border-2 text-white border-white p-2 mb-3 placeholder-gray-300'
                    value={inputData.email}
                    onChange={(e)=>{setInputData({...inputData,email:e.currentTarget.value})}}
                    />
                      <input type="password" name='password' placeholder='password' className='border-2 border-white p-2 mb-3 placeholder-gray-300'
                       value={inputData.password}
                    onChange={(e)=>{setInputData({...inputData,password:e.currentTarget.value})}}
                      />
                      <button className=' font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-blue-600 backdrop-blur-lg p-2' type="submit">Submit</button>
                </form>
            </div>
         </div>
           
        </div>
   
    </div>
    </>
  )
}

export default Login