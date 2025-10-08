import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="bg-gray-900 text-white py-16 px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <img  src='https://sims-bdts.vercel.app/assets/sims-logo-BzVZfdLV.png' alt="SIMS Logo" className="h-10 w-auto animate-fade-in-down" />
                </div>
                <p2 className="text-gray-400 text-base mb-6">
                  The complete institute management solution for modern educational institutions.
                </p2>
              </div>
 
              <div>
                <h3 className="text-lg font-semibold mb-4">Product</h3>
                <ul className="space-y-3 ml-35">
                  <li><a href="#" className="text-gray-400 hover:text-white mr-2 transition-colors">Features</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Integrations</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Updates</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Roadmap</a></li>
                </ul>
              </div>
 
              <div>
                <h3 className="text-lg font-semibold mb-6">Resources</h3>
                <ul className="space-y-3 ml-35">
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Guides</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Webinars</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">API Docs</a></li>
                </ul>
              </div>
 
              <div>
                <h3 className="text-lg font-semibold mb-6">Company</h3>
                <ul className="space-y-3 ml-35">
                  <li><a href="aboutus" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Partners</a></li>
                  <li><a href="" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
                </ul>
              </div>
            </div>
 
            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
              <p className="text-gray-400 mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} SIMS. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a href="/privacypolicy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
 
            <div className="flex justify-center items-center mt-8 mb-4">
              <span className="text-gray-400 mr-2">Designed and Developed By</span>
              <img class="img" src='https://sims-bdts.vercel.app/assets/bdts-q8aFwUpL.png'
                alt="BDTS"
               
              />
              <span className="text-gray-400 ml-2">BDTS</span>
            </div>
          </div>
        </footer>
      
    </div>
  )
}

export default Footer
