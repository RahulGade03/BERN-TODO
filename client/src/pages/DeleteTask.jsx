import React, { useState } from 'react'

const DeleteTask = ({state}) => {
  const {contract, account} = state;
  const [id, setId] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/api/ethereum/deleteCheck/${id}`, {
        method: "GET",
      });
      const data = await res.json();
      console.log(data);
      if (res.status === 200) {
        // proceed with deleting the task
        await contract.methods.deleteTask(id).send({from: account});
      }
      else {
        // show error message
        alert("TaskId does not exist");
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-4"
    >
      <h2 className="text-2xl font-semibold text-slate-800 text-center">Delete Task</h2>

      <input 
        type="number" 
        value={id} 
        onChange={(e) => setId(e.target.value)} 
        name="id"
        placeholder="Enter Task ID"
        className="p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:outline-none"
      />

      <button 
        type="submit" 
        className="w-full bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
      >
        Delete
      </button>
    </form>
  )
}

export default DeleteTask
