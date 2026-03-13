// QuickNotes Component
// A notepad where user can type, save, and delete individual notes
// Each note is stored as an object in an array — similar pattern to TaskList

import { useState } from 'react'
import '../styles/QuickNotes.css'

function QuickNotes() {

  // State to store all saved notes as an array of objects
  // Each note has: { id, text }
  const [notes, setNotes] = useState([])

  // State to track what user is currently typing in the textarea
  const [inputValue, setInputValue] = useState('')

  // Add a new note to the list
  // Ignores empty or whitespace-only input
  const addNote = () => {
    if (inputValue.trim() === '') return

    // Create a new note object with unique id
    const newNote = {
      id: Date.now(),
      text: inputValue.trim(),
    }

    // Add new note to existing notes array
    setNotes([...notes, newNote])

    // Clear textarea after saving
    setInputValue('')
  }

  // Delete a note by filtering it out using its id
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  return (
    <div className="card">

      {/* Header row — title and notes count */}
      <div className="card-header">
        <h2 className="card-title">Quick Notes</h2>
        <span className="notes-count">{notes.length} notes</span>
      </div>

      {/* Textarea to type a new note */}
      <textarea
        className="notes-textarea"
        placeholder="Type your note here..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      {/* Character count */}
      <p className="char-count">{inputValue.length} characters</p>

      {/* Add note button */}
      <button className="add-note-btn" onClick={addNote}>Add Note</button>

      {/* Saved notes list */}
      <ul className="notes-list">
        {notes.length === 0 && (
          <p className="no-notes">No notes yet. Add one above!</p>
        )}
        {notes.map(note => (
          <li key={note.id} className="note-item">

            {/* Note text */}
            <span className="note-text">{note.text}</span>

            {/* Delete button — removes note from list */}
            <button
              className="delete-note-btn"
              onClick={() => deleteNote(note.id)}
            >
              ✕
            </button>

          </li>
        ))}
      </ul>

    </div>
  )
}

export default QuickNotes