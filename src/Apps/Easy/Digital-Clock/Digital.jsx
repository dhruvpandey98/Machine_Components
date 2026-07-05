import { useSearchParams } from 'react-router-dom'
import './Digital.css'
import { useEffect, useState } from 'react'

function Digital() {
    const[time,setTime]=useState(new Date());
    useEffect(() => {
        const interval =setInterval(() => {
            setTime(new Date());
        },1000);
        return ()=> clearInterval(interval);
    }, [])
  return (
    <div>
      <h1>digital clock</h1>
      <h2>{time.toLocaleTimeString()}</h2>
    </div>
  )
}

export default Digital
