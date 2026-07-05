import { useState } from 'react';
import './Accordian.css'

function Accordian() {
    const accordionData = [
        {
            id: 1,
            question: "What is React?",
            answer:
            "React is a JavaScript library used to build user interfaces using reusable components."
        },
        {
            id: 2,
            question: "What is JSX?",
            answer:
            "JSX is a syntax extension for JavaScript that lets you write HTML-like code inside React components."
        },
        {
            id: 3,
            question: "What is useState?",
            answer:
            "useState is a React Hook that allows functional components to store and update state."
        },
        {
            id: 4,
            question: "What is Props?",
            answer:
            "Props are read-only values passed from a parent component to a child component."
        },
        {
            id: 5,
            question: "What is Virtual DOM?",
            answer:
            "The Virtual DOM is a lightweight copy of the real DOM. React compares changes and updates only the necessary parts."
        },
        {
            id: 6,
            question: "What is useEffect?",
            answer:
            "useEffect is a Hook used to perform side effects such as fetching data, timers, or updating the document title."
        }
        ];
    const [openindex,setopenindex]=useState(null)
  return (
    <div>
        <h1>Accordian</h1>
        {accordionData.map((item, index) => (
            <div key={item.id}>
    <h3
      onClick={() =>
        setopenindex(openindex === index ? null : index)
      }
    >
      {item.question}
    </h3>

    {openindex === index && (
      <p>{item.answer}</p>
    )}
  </div>
))}

      
    </div>
  )
}

export default Accordian
