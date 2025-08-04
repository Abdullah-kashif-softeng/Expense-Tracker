import React from 'react'
import { useState } from 'react'
import userImage from "../assets/usericon.png"
import { Link,useNavigate } from 'react-router-dom'
 import { ToastContainer, toast } from 'react-toastify';
import axios from "axios"
const Signup = () => {
      const navigate = useNavigate();
   const [inputData, setInputData] = useState({
        name: "",
        email: "",
        password: ""
    });
    const handleInput = (e) =>{
        e.preventDefault();
        sendInput();
    }
   const sendInput = async () => {
  try {
    const resp = await axios.post(
      "http://localhost:3000/auth/signup",
      inputData,
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
    if (resp.status === 200 || resp.status === 201) {
      toast.success('Signup successful! Redirecting to login...', {
        autoClose: 2000,
      });
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } else {
      toast.error("Unexpected response from server.");
    }

  } catch (err) {
    console.error("Signup error:", err);
    if (err.response?.data?.message) {
      toast.error(err.response.data.message);
    } else {
      toast.error("Signup failed. Please try again.");
    }
  }
};

  return (
    <>
      <h1 className=' font-bold text-5xl text-blue-700 text-center mt-5 p-8'><Link to={"/"}>Expeno</Link></h1>
    <div className='w-full h-full flex justify-center items-center flex-col'>
      
        <div className='w-3/12 bg-blue-500 h-6/12 mb-50 text-white '>
         
         <div className='text-white h-full backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl p-8 shadow-2xl flex justify-evenly items-center flex-col '>
        <h3 className='text-2xl font-bold text-center'>Welcome!</h3>
        <h3 className='text-2xl font-bold text-center'>Sign Up</h3>
            <img className='w-[80px]' src={userImage} alt="" />
            <div className=''>
                <form onSubmit={handleInput} className='flex flex-col'>
                        <input 
                                    type="text"
                                    name='name'
                                    placeholder='Full Name'
                                    className='w-full border-2 text-white border-white p-3 mb-3 placeholder-gray-300 bg-transparent rounded-lg'
                                    value={inputData.name}
                                    onChange={(e) => setInputData({...inputData, name: e.target.value})}
                                    required
                                />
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
                <ToastContainer position="top-center" />
            </div>
         </div>
           
        </div>
   
    </div>
    </>
  )
}

export default Signup