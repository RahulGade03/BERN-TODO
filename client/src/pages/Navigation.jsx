import React from 'react'
import { Link } from 'react-router-dom'

const Navigation = () => {
  return (
    <div className="w-full bg-slate-800 text-white shadow-md p-4">
      <nav className="flex flex-col gap-3 md:flex-row md:gap-6 justify-center">
        <div>
          <Link 
            to="/" 
            className="px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Wallet
          </Link>
        </div>
        <div>
          <Link 
            to="/viewAllTAsks" 
            className="px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            View All Tasks
          </Link>
        </div>
        <div>
          <Link 
            to="/viewTask" 
            className="px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            View Task
          </Link>
        </div>
        <div>
          <Link 
            to="/createTask" 
            className="px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Create Task
          </Link>
        </div>
        <div>
          <Link 
            to="/updateTask" 
            className="px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Update Task
          </Link>
        </div>
        <div>
          <Link 
            to="/deleteTask" 
            className="px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Delete Task
          </Link>
        </div>
      </nav>
    </div>
  )
}

export default Navigation
