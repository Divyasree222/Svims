import React from 'react'

const Demo = () => {
  return (
    <div className='bg-[blue]'>
      <h2 className='font-bold text-white text-5xl text-center pt-30'>Ready to Transform Your Institute?</h2>
      <p className='p-2'>Join thousands of educators who are revolutionizing education with our platform. Start</p> 
        <p>your **free 30-day trial** today - no credit card required.</p>
         <div className='button flex justify-center items-center  '>
    <button onClick={()=>{submit}} className='text-white text-xl font-bold border-2 border-white  p-5 m-7  rounded-full '>Schedule a Demo</button></div>
    </div>
  )
}

export default Demo
