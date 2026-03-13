// TaskList Component
// Tasks state is now managed by App.jsx and passed down as props
// This allows ProductivityStats to access the same tasks data

import { useState } from 'react'
import '../styles/TaskList.css'

// Receive tasks and setTasks as props from App.jsx
function TaskList({ tasks, setTasks }) {

  // Input state stays local — only TaskList needs this
  const [inputValue, setInputValue] = useState('')

  // Add new task to the list
  const addTask = () => {
    if (inputValue.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    }
    setTasks([...tasks, newTask])
    setInputValue('')
  }

  // Toggle task complete/incomplete
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Delete task from list
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Allow adding task by pressing Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  return (
    <div className="card">

      {/* Header row — title and remaining task count */}
      <div className="card-header">
        <h2 className="card-title">Tasks</h2>
        <span className="task-count">
          {tasks.filter(t => !t.completed).length} remaining
        </span>
      </div>

      {/* Input to add new task */}
      <div className="task-input-container">
        <input
          type="text"
          className="task-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Task list */}
      <ul className="task-list">
        {tasks.length === 0 && (
          <p className="no-tasks">No tasks yet. Add one above!</p>
        )}
        {tasks.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="task-checkbox"
            />
            <span className="task-text">{task.text}</span>
            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList