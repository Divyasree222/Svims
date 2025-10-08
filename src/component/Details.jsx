import React from 'react'
import { BookOpen, Users, BarChart2, Briefcase,ClipboardCheck } from 'lucide-react';



const Details = () => {
  return (
    <div className='bg-white'>
    <div className='flex justify-center items-center '>
      <h4 >Powerful Features</h4></div>
      <h3>Everything You Need in One Platform</h3>
      <h6>Designed to<span className='font-bold'> streamline operations</span> and <span className='font-bold'> enhance the educational experience</span> for everyone</h6>
    <div className='p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>

    <div   className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up "> 
          <BookOpen className=' size-12  border-2 border-solid white rounded-md mr-7 p-2'/>
          < h2 className='font-bold text-2xl '>Student Management</h2>
          <p2 className='text-black'>Comprehensive tools to manage student profiles, academic records, and behavioral tracking.</p2>                  
         </div>

         <div  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up">
          <Users className='size-12 border-2 border-solid white rounded-md mr-7 p-2 '/>
          < h2 className='font-bold text-2xl'>Staff Portal</h2>
          <p2 className='text-black'>Empower your faculty with grading tools, class management, and professional development tracking.</p2>                  
          </div>

      <div  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up">
          <BarChart2 className=' size-12 border-2 border-solid white rounded-md mr-7 p-2 bg-red'/>
          < h2 className='font-bold text-2xl'>Performance Analytics</h2>
          <p2 className='text-black'>Real-time dashboards and predictive analytics to monitor and improve student outcomes.</p2>                  
          </div>

          <div  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up">
          <Briefcase className='  size-12 border-2 border-solid white rounded-md mr-7 p-2'/>
          < h2 className='font-bold text-2xl'>Admissions System</h2>
          <p2 className='text-black'>Streamlined digital admissions with automated workflows and parent communication tools.</p2>                  
          </div>

          <div  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up">
          <BookOpen className='size-12 border-2 border-solid white rounded-md mr-7 p-2'/>
          < h2 className='font-bold text-2xl'>Parent Engagement</h2>
          <p2 className='text-black'>Secure portals with real-time updates, messaging, and payment systems for school fees.

</p2>                  
          </div>

          <div  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up">
          <div><ClipboardCheck className='size-12 bg-orange border-2 border-solid white rounded-md mr-7 p-2'/></div>
          < h2 className='font-bold text-2xl'>Attendance & Scheduling</h2>
          <p2 className='text-black'>Secure portals with real-time updates, messaging, and payment systems for school fees.

</p2>                                  
          </div>
         

    </div>
    
    </div>
  )
}

export default Details
