//Displays current time and date 
//Uses usestate + useeffect for live clock
//Updates every second 

import { useState, useEffect } from 'react'
import '../styles/Header.css'

function Header() {
  // State to store current time
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Cleanup interval on unmount
    return () => clearInterval(timer)
  }, [])

  // Format time as 12:45 PM
  const formatTime = (date) => {
    let hours = date.getHours()
    const minutes = date.getMinutes()
    const ampm = hours >= 12 ? 'PM' : 'AM'
    
    hours = hours % 12
    hours = hours ? hours : 12 // 0 becomes 12
    
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes
    
    return `${hours}:${formattedMinutes} ${ampm}`
  }

  // Format date as "Tuesday, April 23"
  const formatDate = (date) => {
    const options = { weekday: 'long', month: 'long', day: 'numeric' }
    return date.toLocaleDateString('en-US', options)
  }

  return (
    <header className="header">
      <div className="time-display">
        <h1 className="time">{formatTime(currentTime)}</h1>
        <p className="date">{formatDate(currentTime)}</p>
      </div>
    </header>
  )
}

export default Header