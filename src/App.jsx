import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Header from './component/header'
import About from './component/About'
import Details from './component/Details'
import Testimonial from './component/testimonal'
import Price from './component/Price'
import Demo from './component/Demo'
import Visit from './component/Visit'
import Get from './component/Get'
import Footer from './component/Footer'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
    <About/>
   <Details/>
   <Testimonial/>
   <Price/>
   <Demo/>
   <Visit/>
   <Get/>
   <Footer/>
    </>
  )
}

export default App
 