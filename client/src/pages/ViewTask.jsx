import React, { useState, useRef } from 'react'

const ViewTask = () => {
  const [task, setTask] = useState();
  const inputRef = useRef();

  const viewTask = async (event) => {
    event.preventDefault();
    try {
      const taskId = inputRef.current.value;
      const res = await fetch(`http://localhost:3000/api/ethereum/viewTask/${taskId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });
      const data = await res.json();
      if (res.status === 200) {
        setTask(data);
        console.log(data);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.log("Error viewing task: ", error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">
      <h2 className="text-2xl font-semibold text-slate-800 text-center mb-4">
        View Task
      </h2>

      <form className="flex gap-2 mb-4" onSubmit={viewTask}>
        <input
          type="number"
          ref={inputRef}
          placeholder="Enter Task ID"
          className="flex-1 p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors"
        >
          View
        </button>
      </form>

      {task?.id!=0 ? 
        <div className="bg-slate-50 p-4 rounded-lg shadow-inner">
          <p><span className="font-semibold">Task ID:</span> {task?.id}</p>
          <p><span className="font-semibold">Name:</span> {task?.name}</p>
          <p><span className="font-semibold">Date:</span> {task?.date}</p>
        </div> : 
        <p className="text-red-500 text-center">No task found with the given ID.</p>
      }
    </div>
  )
}

export default ViewTask
