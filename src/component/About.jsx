import React from 'react'

const About = () => {
  return (
    <>

    <div  className="min-h-screen bg-black text-white flex flex-col items-center justify-start pt-10 px-6 bg-[url('https://tse2.mm.bing.net/th/id/OIP.XBIYVg3CwBISv-nzI9929gHaEK?pid=Api&P=0&h=180')] bg-cover">
      
    <div class='image'>
     
      <img src="https://sims-bdts.vercel.app/assets/sims-logo-BzVZfdLV.png"  alt='sims-logo'/>
    
      <h1>Smart Institute Management System</h1>
      <p>
      The all-in-one platform that simplifies administration,</p> 
      <p>enhances learning, and connects your institute community.</p></div>
      <div className="flex justify-center items-center">
      
        <button onClick={()=>{Submit}} className='border-2 border-solid rounded-md m-7 p-2 font-bold bg-blue-500  text-white hover:bg-blue-600 focus:outline-none'>Get started</button>
           <button onClick={()=>{Submit}} className='border-2 border-solid white rounded-md m-7 p-2 font-bold text-white'>Explore features</button></div>
        <div className="flex justify-center items-center">
           
          <div className=' border-2 border-solid white rounded-md mr-5 p-0.5'><h2>500+</h2>
            <h5>Institues</h5></div>  
           <div className=' border-2 border-solid rounded-md mr-5 p-0.5'> <h2>1M+</h2>
            <h5>Students</h5></div>
           <div className=' border-2 border-solid rounded-md'> <h2>24/7</h2>
            <h5>Support</h5></div>
        </div>
        </div>
         </>
  )
}

export default About
