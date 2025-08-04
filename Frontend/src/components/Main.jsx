import React from 'react'
import tranferIcon from "../assets/tranfericon.png"
import accountIcon from "../assets/accounticon.png"
import secuirtyIcon from "../assets/securityicon.png"
const Main = (props) => {
  return (
    <div id='solution' className= {` w-full h-[700px] flex items-center justify-center  mt-5 ${props.color?"bg-black text-white":"bg-white text-black"}`} >
        <div className='w-11/12 rounded-4xl h-11/12 flex justify-center items-center  m-auto border-2 border-transparent shadow-2xl '> 
                <div className=' w-11/12   m-auto flex flex-col h-11/12 justify-center items-center mt-20' >
  <div className=' w-full flex justify-around items-center' >
  <div className='flex justify-center items-center text-left flex-col w-2/4'>  
    <h3 className='font-bold text-6xl'>Future Payments</h3>
  <h1 className='pt-2 text-2xl'>Exzperience that grows with your scale</h1>


  </div>
  <div className='w-2/4 flex justify-end items-end text-1xl text-right'><p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br /> Nam nisi eligendi reprehenderit aliquid asperiores doloribus autem <br /> numquam iste odio eum ex quas, fuga ab debitis accusantium. Eos perferendis magnam quam?</p></div>
  </div>
  <div className='w-full  flex justify-evenly mt-32 h-[280px]'>

  
  <div className='flex justify-center items-center flex-col w-1/3'>
    <img className={`w-[60px] ${props.color?"bg-white":null}`} src={tranferIcon} alt="" />
    <h3>instant Tranfers</h3>
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum, quis vitae provident explicabo voluptatem aperiam eum illum blanditiis ducimus recusandae.</p>
                </div>
                <div className='flex justify-center items-center flex-col w-1/3'>
    <img className={`w-[60px] ${props.color?"bg-white":null}`} src={accountIcon} alt="" />
    <h3>Multiple Bank Accounts</h3>
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum, quis vitae provident explicabo voluptatem aperiam eum illum blanditiis ducimus recusandae.</p>
                </div>
                <div className='flex justify-center items-center flex-col w-1/3'>
    <img className={`w-[60px] ${props.color?"bg-white":null}`} src={secuirtyIcon} alt="" />
    <h3>Enhanced Security</h3>
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum, quis vitae provident explicabo voluptatem aperiam eum illum blanditiis ducimus recusandae.</p>
                </div>
               </div>
                    

                </div>
            </div>
        
    </div>
  )
}

export default Main