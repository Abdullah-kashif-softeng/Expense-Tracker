import React from 'react'

const Mainmid = (props) => {
  return (
    <div id='howitworks' className={`${props.color?"bg-black text-white":"bg-blue-500 text-white"} w-full h-full p-6  `}>
        <div className='w-9/12  m-auto flex flex-col justify-center rounded-4xl  border-2 border-transparent shadow-2xl'>
            <div className='flex  items-center p-4'>
                <div>
           <p>Step</p>
           <h2 className='text-4xl'>Track your returns with <br />
            an account that Tracks and shows.
           </h2>
            </div>
            </div>
            <div className=' flex p-4'>
         <div className='backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl p-8 shadow-xl flex flex-col justify-start items-start'>
          <p className="text-4xl font-bold bg-gradient-to-b from-white via-white/40 to-white/0 text-transparent bg-clip-text">
  1
</p>

            <p className='text-2xl font-bold pb-2 pt-2'>open your account</p>
            <p className='text-sm'>Signup to Expeno and set up your account from the dashboard</p>
         </div>
          <div className='backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl p-8 shadow-xl flex flex-col justify-start items-start ml-3'>
          <p className="text-4xl font-bold bg-gradient-to-b from-white via-white/40 to-white/0 text-transparent bg-clip-text">
  2
</p>
            <p className='text-2xl font-bold pb-2 pt-2'>Manage and Track your money</p>
            <p className='text-sm'>Signup to Expeno and track and manage your money</p>
         </div>
         <div className='backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl p-8 shadow-xl flex flex-col justify-start items-start ml-3'>
            <p className="text-4xl font-bold bg-gradient-to-b from-white via-white/40 to-white/0 text-transparent bg-clip-text">3</p>
             <p className='text-2xl font-bold pb-2 pt-2'>Watch your balance grow</p>
            <p className='text-sm'>With eye pleasing visuals see and watch your balance grow</p>
         </div>
            </div>
        </div>
    </div>
  )
}

export default Mainmid