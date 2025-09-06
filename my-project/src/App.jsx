import React from 'react'
import image1 from './assets/images/background-pattern-mobile.svg'
import Accordion from './components/Accordion'



const App = () => {
  return (
    <>
    <img src= {image1} className='w-full' alt="" />
    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-200 to-purple-100">
      
    <Accordion/>
      
    </div>
    </>
  )
}

export default App
