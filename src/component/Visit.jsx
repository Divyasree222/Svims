import React from 'react';
import { ExternalLink, Code, Cloud, Smartphone, BarChart2 } from 'lucide-react';

const ServiceItem = ({ icon: Icon, text }) => (
  <div className="flex items-center text-lg font-medium text-gray-300 hover:text-white transition duration-200">
    <Icon className="h-5 w-5 mr-3 text-indigo-400" />
    <span>{text}</span>
  </div>
);


const Visit = () => {
  return (
    <>
     
      <section className="bg-gray-800 py-6 px-4  lg:px-8 ">
        <div className="max-w-6xl mx-auto">
         
          <div className="flex items-center mb-8">
            
            <div className="  p-2 mr-3">
             <img class='img' src="https://sims-bdts.vercel.app/assets/bdts-q8aFwUpL.png" alt='BDTS'/>
            </div>
            <h2 className="text-3xl font-bold text-white">
              Basel Dynamic Tech Solutions
            </h2>
          </div>

          <div className="flex flex-col flex-row lg:justify-between items-start">
            
            <p2 className="max-w-lg text-lg text-gray-300 mb-8  mr-10">
              The innovative force behind SIMS, delivering cutting-edge technology solutions for education.
            </p2>

           
            <div className="grid grid-cols-2 gap-y-2 gap-x-6 ">
              <ServiceItem icon={Code} text="Custom Development" />
              <ServiceItem icon={Cloud} text="Cloud Solutions" />
              <ServiceItem icon={Smartphone} text="Mobile Apps" />
              <ServiceItem icon={BarChart2} text="Data Analytics" />
            </div>
          </div>

          <a
            href="https://www.bdtswebsite.com" 
            target="_blank"
            className="mt-10 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Visit BDTS Website
            <ExternalLink className="ml-2 h-4 w-4 " />
          </a>
        </div>
      </section>

     
    </>
  );
};

export default Visit;