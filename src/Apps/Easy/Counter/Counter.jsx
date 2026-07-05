import { useState } from 'react'
import './Counter.css'

function Counter() {
    const [count,setcount]=useState(0);
    function increment(){
        setcount(count+1);
    }
    function decrement(){
        setcount(count-1);
    }
  return (
    <div>
      <h2>{count}</h2>
      <button onClick = {increment}>Increment</button>
      <button onClick = {decrement}>Decrement</button>
    </div>
  )
}

export default Counter
