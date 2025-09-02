import React, { useState, useEffect } from 'react'

const ViewAllTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    try {
      const fetchTask = async () => {
        const res = await fetch("http://localhost:3000/api/ethereum/viewAllTask", {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });
        const data = await res.json();
        if (res.status === 200) {
          setTasks(data);
          console.log(data);
        } else {
          throw new Error(data.error);
        }
      };
      fetchTask();
    } catch (err) {
      console.log("Error fetching tasks: ", err);
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">
      <h2 className="text-2xl font-semibold text-slate-800 text-center mb-4">
        All Tasks
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-700">
              <th className="px-4 py-2 text-left">Task ID</th>
              <th className="px-4 py-2 text-left">Task Name</th>
              <th className="px-4 py-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {
              tasks.map(task => {
                return(
                  task.id != 0 &&
                <tr className="border-b hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-2">{task.id}</td>
                  <td className="px-4 py-2">{task.name}</td>
                  <td className="px-4 py-2">{task.date}</td>
                </tr>
                )
            })
          }
          </tbody>
        </table>
      </div>
    </div>
  )
};

export default ViewAllTasks;
