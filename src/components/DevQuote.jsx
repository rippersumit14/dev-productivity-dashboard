// DevQuote Component
// Displays a random developer quote from local quotes data
// Uses Math.random() to pick a quote instead of an external API

import { useState } from 'react'
import quotes from '../utils/quotes'
import '../styles/DevQuote.css'

function DevQuote() {

  // Pick a random quote from the local quotes array
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    return quotes[randomIndex]
  }
  
  // State to store the currently displayed quote
  // Initialised with a random quote on first render
  const [currentQuote, setCurrentQuote] = useState(getRandomQuote)

  // Pick and display a new random quote on button click
  const fetchQuote = () => {
    setCurrentQuote(getRandomQuote())
  }

  return (
    <div className="card">

      {/* Header row — title and new quote button */}
      <div className="card-header">
        <h2 className="card-title">Dev Quote</h2>
        <button className="refresh-btn" onClick={fetchQuote}>
          New Quote
        </button>
      </div>

      <div className="quote-content">

        {/* Quote text */}
        <p className="quote-text">"{currentQuote.text}"</p>

        {/* Quote author */}
        <p className="quote-author">— {currentQuote.author}</p>

      </div>
    </div>
  )
}

export default DevQuote