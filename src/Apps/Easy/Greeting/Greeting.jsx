import { useEffect, useState } from 'react'
import './Greeting.css'

function Greeting() {
    const [greeting, setgreeting] = useState("");
    useEffect(() => {
    const time = new Date().getHours();

    if (time < 12) {
        setgreeting("Good Morning");
    } else if (time < 17) {
        setgreeting("Good Afternoon");
    } else if (time < 21) {
        setgreeting("Good Evening");
    } else {
        setgreeting("Good Night");
    }
    }, []);
  return (
    <div>
      <div className="container">
        <h1>{greeting}</h1>
        
        
      </div>
    </div>
  )
}

export default Greeting
