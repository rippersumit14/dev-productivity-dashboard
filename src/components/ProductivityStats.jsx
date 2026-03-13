//Shows problems solved count
//Shows streak days with fire emoji 
//Uses useState for stats 
//Static display (can be enhanced later)

//Tasklist 




import '../styles/ProductivityStats.css'


//component ProductivityStats will receive tasks as a prop 

//declaring the functional component 
function Productivity({ tasks }){

    //derive the stats from the tasks array 
    const total = tasks.length
    const completed = tasks.filter(task => task.completed).length
    const remaining = tasks.filter(task => !task.completed).length

    //calculating the completion percentage 
    //If no tasks exist show 0 to avoid by dividing zero
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)
    return (
    <div className="card">

      {/* Header row */}
      <div className="card-header">
        <h2 className="card-title">Productivity Stats</h2>
        <span className="percentage-badge">{percentage}%</span>
      </div>

      {/* Progress bar */}
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Stats row — total, completed, remaining */}
      <div className="stats-row">

        <div className="stat-box">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total</span>
        </div>

        <div className="stat-box">
          <span className="stat-number completed-number">{completed}</span>
          <span className="stat-label">Completed</span>
        </div>

        <div className="stat-box">
          <span className="stat-number remaining-number">{remaining}</span>
          <span className="stat-label">Remaining</span>
        </div>

      </div>
    </div>
  )
}

export default Productivity
