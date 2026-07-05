import { useState } from 'react'
import './Modes.css'

const Modes = () => {
    const[mode,setmode]=useState(false);

  return (
    <div className={mode ? "light" : "dark"}>
      <button onClick={() => setmode(!mode)}>{mode}</button>
    </div>
  )
}

export default Modes
