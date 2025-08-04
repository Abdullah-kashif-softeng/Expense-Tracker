import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react';
const Navbar = () => {
     const [color,setColor]=useState(false);
  return (
     
    <div className=' w-[full] pt-8'>
        <div className='bg-white m-auto max-w-[800px] rounded-4xl p-5 border-2 border-transparent shadow-2xl '>
            <div className='flex justify-evenly relative'>
                <div className='flex justify-center items-center'>
                    <h1 className='absolute left-0 font-bold text-3xl text-blue-700'>Expeno</h1>
                </div>
                <div >
                <nav>
                    <ul className='flex'>
                      <a href="#solution"> <li  className='pr-3'> Solution</li></a>
                        <a href="#howitworks"><li className='pr-3'>How it works</li></a>
                        <li className='pr-3'>FAQ</li>
                        <li className='pr-3'>Pricing</li>
                    </ul>
                </nav>
                </div>
                <div className='flex justify-center items-center'>
                    
                    <button className='absolute right-0 border-4 border-blue-700 text-blue-700 font-bold rounded-4xl pt-2 pb-2 pl-5 pr-5'><Link to="/signup">Signup</Link></button>
                    <button className='absolute right-26 border-4 border-blue-700 bg-blue-700 text-white font-bold rounded-4xl pt-2 pb-2 pl-5 pr-5'><Link to='/login'>Login</Link></button>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default Navbar