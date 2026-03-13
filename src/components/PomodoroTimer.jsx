// 25-minute countdown timer
// Start/Pause/Reset buttons
// Uses useState for time
// Uses useEffect + setInterval for countdown
// Visual indicators

import { useEffect, useState } from "react"
import '../styles/PomodoroTimer.css'

// Creating the functional component
function PomodoroTimer() {

  // Multiple related states
  const [timeLeft, setTimeLeft] = useState(25 * 60) // in seconds
  const [isRunning, setIsRunning] = useState(false)
  const [isBreak, setIsBreak] = useState(false)

  // Effect runs every time isRunning or timeLeft changes
  useEffect(() => {

    // If timer is not running do nothing and exit early
    if (!isRunning) return

    // Start interval — ticks every second
    const timer = setInterval(() => {

      setTimeLeft(prev => {

        // When timer hits 0 switch between work and break
        if (prev === 0) {
          // If currently on break switch to work session (25 mins)
          // If currently on work switch to break session (5 mins)
          setIsBreak(b => !b)
          return isBreak ? 25 * 60 : 5 * 60
        }

        // Otherwise just decrease time by 1 second
        return prev - 1
      })

    }, 1000)

    // Cleanup interval when effect re-runs or component unmounts
    return () => clearInterval(timer)

  }, [isRunning, timeLeft, isBreak])

  // Derive minutes and seconds from timeLeft for display
  // Math.floor gets the whole number of minutes
  const minutes = Math.floor(timeLeft / 60)

  // Modulo gets the leftover seconds after removing full minutes
  const seconds = timeLeft % 60

  // Format single digit numbers with a leading zero
  // So 4 seconds shows as 04 not just 4
  const formatTime = (num) => String(num).padStart(2, '0')

  // Start or pause the timer by toggling isRunning
  const toggleTimer = () => {
    setIsRunning(prev => !prev)
  }

  // Reset timer back to initial work session state
  const resetTimer = () => {
    setIsRunning(false)
    setIsBreak(false)
    setTimeLeft(25 * 60)
  }

  return (
    <div className="card">

      {/* Header row — title and session label */}
      <div className="card-header">
        <h2 className="card-title">Pomodoro Timer</h2>
        {/* Show current session type */}
        <span className={`session-badge ${isBreak ? 'break' : 'work'}`}>
          {isBreak ? '☕ Break' : '💻 Work'}
        </span>
      </div>

      {/* Timer display */}
      <div className="timer-display">
        <span className="timer-text">
          {formatTime(minutes)}:{formatTime(seconds)}
        </span>
      </div>

      {/* Progress indicator — shrinks as time passes */}
      <div className="timer-progress-container">
        <div
          className="timer-progress-fill"
          style={{
            width: `${(timeLeft / (isBreak ? 5 * 60 : 25 * 60)) * 100}%`
          }}
        />
      </div>

      {/* Control buttons */}
      <div className="timer-buttons">

        {/* Start or Pause button based on isRunning state */}
        <button
          className={`timer-btn ${isRunning ? 'pause' : 'start'}`}
          onClick={toggleTimer}
        >
          {isRunning ? '⏸ Pause' : '▶ Start'}
        </button>

        {/* Reset button */}
        <button className="timer-btn reset" onClick={resetTimer}>
          ↺ Reset
        </button>

      </div>
    </div>
  )
}

export default PomodoroTimer