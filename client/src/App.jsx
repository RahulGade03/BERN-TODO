import './App.css';
import { useState } from 'react';
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import CreateTask from "./pages/CreateTask";
import DeleteTask from "./pages/DeleteTask";
import Navigation from "./pages/Navigation";
import UpdateTask from "./pages/UpdateTask";
import ViewAllTasks from "./pages/ViewAllTasks";
import ViewTask from "./pages/ViewTask";
import Wallet from "./pages/Wallet";
import Layout from './pages/Layout';

function App() {
  const [state, setState] = useState({
    web3: null,
    account: null,
    contract: null
  })

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        {path: '/', element: <Wallet setState={setState}/>},
        {path: '/createTask', element: <CreateTask state={state} setState={setState}/>},
        {path: '/deleteTask', element: <DeleteTask state={state} setState={setState}/>},
        {path: '/viewAllTasks', element: <ViewAllTasks/>},
        {path: '/updateTask', element: <UpdateTask state={state} setState={setState}/>},
        {path: '/viewTask', element: <ViewTask/>}
      ]
    }
  ])

  return (
    <RouterProvider router={router}/>
  )
}

export default App