import React from 'react'
import AccordionItem from './AccordionItem'

const Accordion = () => {
    const faqs = [
        {
            question:  "is Frontend Mentor free?",
            answer: "yes,it is free"

        },
        {
            question:  "Can i use Frontend Mentor projects in my portifolio",
            answer: "yes, yes you can use it"

        },
        {
            question:  "how can it get help  if i am stuck on a chalange",
            answer: "yes,it is free"

        },
    ]
  return (
    <div className="max-w-lg  mx-auto bg-white p-6 rounded-2xl shadow-lg md:max-w-xl">
        <h2>what is Frontend Mentor ,and how will it help me</h2>
        <h1 className="text-3xl font-bold mb-6 text-purple-700 text-center md:text-left">FAQS</h1>
        {faqs.map((faq,index) =>(
            <AccordionItem key ={index} {...faq} />
        )
    ) }
      
    </div>
  )
}

export default Accordion
