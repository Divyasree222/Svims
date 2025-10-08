import React from 'react'
import { Star } from 'lucide-react';

const Testimonal = () => {
  return (
    <div>
         <div className='flex justify-center items-center '>
      <h4 >Trusted By Schools Worldwide</h4></div>
        <h3>What Our Customers Say</h3>
        <h6>Hear directly from the educators and administrators who love SIMS</h6>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-5">
              {/* Testimonial 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p2 className="text-gray-700 mb-6 italic">
                 "SIMS transformed how we operate. **Attendance tracking** that used to take hours now happens automatically, and our parents love the real-time updates."
                </p2>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4 text-indigo-600 font-bold text-lg border border-indigo-200">
                    SM
                  </div>
                  <div>
                    <div><h4 className="flex justify-center items-center mb-5">Sarah Mitchell</h4></div>
                    <p2 className="text-gray-600 text-sm">Principal, Greenfield Academy</p2>
                  </div>
                </div>
              </div>
 
              {/* Testimonial 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up delay-100">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p2 className="text-gray-700 mb-6 italic">
                  "The **analytics dashboard** gives us insights we never had before. We've improved our graduation rates by 15% since implementing SIMS."
                </p2>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4 text-blue-600 font-bold text-lg border border-blue-200">
                    DJ
                  </div>
                  <div>
                   <div> <h4 className="font-bold text-gray-900">David Johnson</h4></div>
                    <p2 className="text-gray-600 text-sm">Superintendent, Metro School District</p2>
                  </div>
                </div>
              </div>
 
              {/* Testimonial 3 */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 animate-fade-in-up delay-200">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p2 className="text-gray-700 mb-6 italic">
                  "As a teacher, I save at least **2 hours per week** on administrative tasks. The gradebook interface is intuitive and the parent communication tools are fantastic."
                </p2>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mr-4 text-purple-600 font-bold text-lg border border-purple-200">
                    ER
                  </div>
                  <div>
                  <div><h4 className="font-bold text-gray-900">Emily Rodriguez</h4></div> 
                    <p2 className="text-gray-600 text-sm">Teacher, Hillside High School</p2>
                  </div>
                </div>
              </div>
            </div>
            </div>
       
       )
}

export default Testimonal


