import './styles/App.css'
import { useState } from 'react'
import Header from './components/Header'
import TaskList from './components/TaskList'
import QuickNotes from './components/QuickNotes'
import DevQuote from './components/DevQuote'
import Productivity from './components/ProductivityStats'
import PomodoroTimer from './components/PomodoroTimer'


function App() {

  // Tasks state lifted up here so both TaskList and ProductivityStats can access it
  const [tasks, setTasks] = useState([])

  return (
    <div className="app">
      <Header />
      <div className="dashboard">
        <div className="left-section">
          <TaskList tasks={tasks} setTasks={setTasks} />
          <Productivity tasks={tasks} />
        </div>
        <div className="right-section">
          { <PomodoroTimer /> }
          <DevQuote />
          <QuickNotes />
        </div>
      </div>
    </div>
  )
}

export default App