import React from 'react'

const About = () => {
  return (
    <>
    {/* <header><img  src="https://sims-bdts.vercel.app/assets/sims-logo-BzVZfdLV.png"/></header> */}

    <div  className="min-h-screen bg-black text-white flex flex-col  text-center justify-start pt-10 px-6 bg-[url('https://tse2.mm.bing.net/th/id/OIP.XBIYVg3CwBISv-nzI9929gHaEK?pid=Api&P=0&h=180')] bg-cover">
    <div>
     <div className='text-center w-100'>
      <img src="https://sims-bdts.vercel.app/assets/sims-logo-BzVZfdLV.png"  alt='sims-logo'/></div>
    
      <h1>Smart Institute Management System</h1>
      <p>
      The all-in-one platform that simplifies administration,</p> 
      <p>enhances learning, and connects your institute community.</p></div>
      <div className="flex justify-center items-center">
      
        <button onClick={()=>{Submit}} className='border-2 border-solid rounded-md m-7 p-2 font-bold bg-blue-500  text-white hover:bg-blue-600 focus:outline-none'>Get started</button>
           <button onClick={()=>{Submit}} className='border-2 border-solid white rounded-md m-7 p-2 font-bold text-white'>Explore features</button></div>
        <div className="flex justify-center items-center">
           
          <div className=' border-2 border-solid white rounded-md mr-7 p-1'><p className='font-bold'>500+</p>
            <p>Institues</p></div>  
           <div className=' border-2 border-solid rounded-md mr-5  p-1'> <p className='font-bold'>1M+</p>
            <p>Students</p></div>
           <div className=' border-2 border-solid rounded-md    p-1'> <p className='font-bold'>24/7</p>
            <p>Support</p></div>
        </div>
        </div>
         </>
  )
}

export default About
