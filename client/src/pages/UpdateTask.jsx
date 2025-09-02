import React, { useState } from 'react'

const UpdateTask = ({state}) => {
  const {contract, account} = state;
  const [form, setForm] = useState({
    id: '',
    Name: '',
    Date: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // api call to check if date clashes with another task or not
      const res = await fetch("http://localhost:3000/api/ethereum/updateCheck", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({id: form.id, Name: form.Name, Date: form.Date})
      });
      const data = await res.json();
      console.log(data);
      if (res.status === 200) {
        // proceed with updating the task
        await contract.methods.updateTask(form.id, form.Name, form.Date).send({from: account});
      }
      else{
        // show error message
        alert("Date conflict or invalid task ID");
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }
  
  return (
    <form 
      onSubmit={handleSubmit} 
      className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-4"
    >
      <h2 className="text-2xl font-semibold text-slate-800 text-center">Update Task</h2>

      <label className="flex flex-col text-slate-700">
        Task ID:
        <input 
          type="number" 
          onChange={handleChange} 
          name="id"
          className="mt-1 p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </label>

      <label className="flex flex-col text-slate-700">
        Task Name:
        <input 
          type="text" 
          onChange={handleChange} 
          name="Name"
          className="mt-1 p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </label>

      <label className="flex flex-col text-slate-700">
        Date:
        <input 
          type="text" 
          onChange={handleChange} 
          name="Date"
          placeholder="DD/MM/YYYY"
          className="mt-1 p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </label>

      <button 
        type="submit" 
        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
      >
        Update
      </button>
    </form>
  )
}

export default UpdateTask
