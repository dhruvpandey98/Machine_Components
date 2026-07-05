import { useState } from 'react'
import './Button.css'

function Button() {
    const[update,setupdate]=useState("ON")
    function change(){
        setupdate(update === "ON" ? "OFF" : "ON")
    }
  return (
    <div>
      <button onClick={change}>{update}</button>
    </div>
  )
}

export default Button
