import React from 'react'
import {  Phone, Mail, MapPin } from 'lucide-react';
 

const Get = () => {
  return (
    <div>
        <section className="py-10 px-6 bg-white">
          <div className="container ">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-2">Get In Touch</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Have questions? Our team is here to help you find the right solution.
              </p>
            </div>
           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-gray-50 p-8 rounded-xl text-center">
                <div className="flex justify-center mb-4">
                  <Phone size={48} className="text-indigo-600" />
                </div>
                <h2 className="text-xl font-bold mb-2">Phone Support</h2>
                <p2 className="text-gray-600 mb-4">Speak directly with our support team</p2>
                <a href="tel:+18005551234" className="text-indigo-600 font-medium hover:underline">+1 (800) 555-1234</a>
              </div>
             
              <div className="bg-gray-50 p-8 rounded-xl text-center">
                <div className="flex justify-center mb-4">
                  <Mail size={48} className="text-indigo-600" />
                </div>
                <h2 className="text-xl font-bold mb-2">Email Us</h2>
                <p2 className="text-gray-600 mb-4">Get answers to your questions</p2>
                <a href="mailto:support@sims.edu" className="text-indigo-600 font-medium hover:underline">support@sims.edu</a>
              </div>
             
              <div className="bg-gray-50 p-8 rounded-xl text-center">
                <div className="flex justify-center mb-4">
                  <MapPin size={48} className="text-indigo-600" />
                </div>
                <h2 className="text-xl font-bold mb-2">Visit Us</h2>
                <p2 className="text-gray-600 mb-4">Our headquarters</p2>
                <address className="not-italic text-indigo-600 font-medium">
                  123 Education Blvd, Suite 100<br />
                  San Francisco, CA 94107
                </address>
              </div>
            </div>
          </div>
        </section>
      
    </div>
  )
}

export default Get

