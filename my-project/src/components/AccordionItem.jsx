import React, { useState } from 'react'

const AccordionItem = ({question, answer}) => {
    const [isOpen ,setIsopen] = useState(false)
  return (
    
    <div  className="border-b py-4">
      <h1></h1>
        <button onClick={() => setIsopen(!isOpen)}
            className="w-full flex justify-between items-center text-left font-bold text-gray-800 hover:text-purple-700
             focus:text-purple-700 focus:outline-none transition-colors duration-200">
          {question}<span  className="text-purple-700">{isOpen ? "-" : "+" }</span>
           
          
        </button>
        {isOpen && <p className="mt-2 text-gray-600 md:text-base">{answer}</p>}
      
    </div>
  )
}

export default AccordionItem
