import React, { useState } from 'react'

const accordionItems = (question, answer) => {
    const [isOpen ,setIsopen] = useState(false)
  return (
    <div>
        <button onClick={ () => setIsopen(!isOpen)}>
            {question}
                <span>{isOpen ? "-" : "+"}</span>
                {isOpen && <p>{answer}</p>}
        </button>
      
    </div>
  )
}

export default accordionItems
