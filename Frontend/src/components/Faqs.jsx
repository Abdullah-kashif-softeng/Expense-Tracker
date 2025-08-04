import React from 'react'
import { useState } from 'react'
const Faqs = (props) => {
    const [toggle,setToggle]=useState(null);
  return (
    <div className={`w-full h-full pt-6 pb-6  ${props.color?"bg-black text-white":"bg-blue-200"}`}>
        <div className='w-5/12 m-auto '>
        <div className='flex justify-center items-center flex-col'>
            <h1 className='text-4xl'>Frequently asked questions</h1>
            <p>Find questions and answers related to Expeno, servic
              es, and more</p>
              </div>
            <div>
               <div className='backdrop-blur-md bg-gradient-to-b from-blue-400/30 to-white/20 border border-white/30 rounded-2xl p-8 shadow-xl flex flex-col justify-center items-center mt-4'
 onClick={()=>{setToggle(toggle===0?null:0)}}>
                    
                  
                    <h3 className={`text-2xl font-bold ${props.color?"text-white":"text-blue-500"}`} >Does Expeno have a mobile app?</h3>
                      { toggle===0 &&
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odio aliquid vitae cum possimus laborum harum veniam, blanditiis architecto! Nulla inventore eligendi necessitatibus placeat et expedita?</p>}


                </div>
                <div  className='backdrop-blur-md bg-gradient-to-b from-blue-400/30 to-white/20 border border-white/30 rounded-2xl p-8 shadow-xl flex flex-col justify-center items-center mt-4 mb-4'  onClick={()=>{setToggle(toggle===1?null:1)}}>
                    <h3 className={`text-2xl font-bold ${props.color?"text-white":"text-blue-500"}`}>Can I cancel my subscription?</h3>
                    {toggle===1&&
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum illo libero iste! Adipisci unde totam corrupti voluptatibus. Sit animi repellat nemo debitis amet assumenda non.</p>
}
                </div>
                <div  className='backdrop-blur-md bg-gradient-to-b from-blue-400/30 to-white/20 border border-white/30 rounded-2xl p-8 shadow-xl flex flex-col justify-center items-center' onClick={()=>{setToggle(toggle===2?null:2)}}>
                    <h3 className={`text-2xl font-bold ${props.color?"text-white":"text-blue-500"}`}>Do you provide additional support?</h3>
                    {toggle===2 &&
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, in. Optio, quis id, ratione velit odit voluptatem explicabo distinctio minus eligendi similique quidem maxime quasi.</p>
}
                </div>
            </div>

        </div>
    </div>
  )
}

export default Faqs