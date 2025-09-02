import React, { useState } from 'react'

const CreateTask = ({state}) => {
  const [form, setForm] = useState({
    Name: "",
    Date: ""
  })

  const {account, contract} = state;

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(form);
    try {
      const res = await fetch("http://localhost:3000/api/ethereum/createCheck", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({Date: form.Date})
      });
      const data = await res.json();
      console.log("Data: ", data);
      if (res.status === 200) {
        // create task
        await contract.methods.createTask(form.Name, form.Date).send({from: account})
      }
      else {
        alert(`Task exists with name "${data.Name}"`);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleChange = (e) => {
    setForm ({...form, [e.target.name]: e.target.value})
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-4"
    >
      <h2 className="text-2xl font-semibold text-slate-800 text-center">Create Task</h2>

      <label className="flex flex-col text-slate-700">
        Name:
        <input 
          name="Name" 
          onChange={handleChange} 
          value={form.Name} 
          type="text" 
          className="mt-1 p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:outline-none"
        />
      </label>

      <label className="flex flex-col text-slate-700">
        Date:
        <input 
          name="Date" 
          onChange={handleChange} 
          value={form.Date} 
          type="text" 
          placeholder="DD/MM/YYYY"
          className="mt-1 p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:outline-none"
        />
      </label>

      <button 
        type="submit" 
        className="w-full bg-teal-600 text-white py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors"
      >
        Add Task
      </button>
    </form>
  )
}

export default CreateTask;
