import React from 'react'
import Navbar from './Navbar'
import headerIMG from "../assets/headerimg.jpg"
import { useState } from 'react'
const Header = (props) => {
 
  return (
    <div className={`min-h-screen ${props.color?"bg-black":"bg-blue-200"} `}>
      <Navbar />
      
      <div className='flex justify-around items-center h-[calc(100vh-100px)]'>
         <div className={`flex-col ml-20 text-9xl font-extrabold bg-clip-text ${
      props.color
        ? 'text-white'
        : 'text-transparent bg-gradient-to-r from-blue-400 to-blue-700 backdrop-blur-lg'
    }`}>
      <h1 className='font-bold text-7xl pt-2 pb-4'>Get Paid Early</h1>
      <h2 className='font-bold text-5xl pt-2 pb-6'>Visualize your spendings</h2>
      <h2 className='font-bold text-3xl pl-2'>Your financial status</h2>
    </div>
        <div className='mr-5'>
          <img className='w-[520px]' src={headerIMG} alt="" />
        </div>
      </div>
    </div>
  )
}
export default Header