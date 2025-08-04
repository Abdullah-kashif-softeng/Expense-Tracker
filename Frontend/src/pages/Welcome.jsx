import React, { useState } from 'react'
import Header from '../components/Header'
import Main from '../components/Main'
import Mainmid from '../components/Mainmid'
import Faqs from '../components/Faqs'

import sunIcon from "../assets/sun.png"
const Welcome = () => {
  const [color,setColor]=useState(false);
  return (
    <>
    <div className='relative'>
    <button className={`absolute top-5 left-5 ${color?"bg-white":null} `}  onClick={()=>{setColor(!color)}}>
      <img src={sunIcon} alt="" />
    </button>
    
    

    <div className={`${color?"bg-black":"bg-white"}`}>
    <Header color={color}/>
    <Main color={color}/>
    <Mainmid color={color}/>
    <Faqs color={color}/>
    
    </div>
    </div>
    </>
    
  )
}

export default Welcome