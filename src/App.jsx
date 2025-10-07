import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Header from './component/header'
import About from './component/About'
import Home from './component/Home'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
    <About/>
    {/* <Home/> */}
    </>
  )
}

export default App
 