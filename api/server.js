// 0xbf0cc4b1387562b18d57449f337491af0e3a84bd

const express = require('express');
const cors=  require('cors');
const ABI = require("./ABI.json");
const {Web3} = require('web3');

const app  = express();

const web3 = new Web3('https://alien-boldest-uranium.ethereum-sepolia.quiknode.pro/cccd48313e2dcf82fb4ebf9df668d481f3c6ad10/');

const contractAddress = "0xbf0cc4b1387562b18d57449f337491af0e3a84bd";

const contract = new web3.eth.Contract(ABI, contractAddress);

app.use(cors());
app.use(express.json());

const dateClashCheck = async(Date) => {
    const tasks = await contract.methods.allTask().call();
    const foundTask = tasks.find((task) => task.date === Date);
    console.log(foundTask);
    if (foundTask != undefined) {
        return foundTask;
    }
    return false;
}

app.get("/api/ethereum/viewTask/:id", async (req, res) => {
    const {id} = req.params;
    try {
        const task = await contract.methods.viewTask(id).call();
        // console.log(task);   
        const taskObj = {
            id: Number(task.id),
            name: task.name,
            date: task.date
        }
        res.status(200).send(taskObj);
    }
    catch(err) {
        res.status(500).send({error: err.message});
    }
})

app.get("/api/ethereum/viewAllTask", async (req, res) => {
    try {
        const tasks = await contract.methods.allTask().call();
        // console.log(tasks);
        if (tasks.length<1) {
            res.status(400).send({error: "No tasks Found"});
        }
        else {
            const allTAsks = tasks.map((task) => {
                return {
                    id: Number(task.id),
                    name: task.name,
                    date: task.date
                }
            })
            res.status(200).send(allTAsks);
        }

    } catch (error) {
        res.status(500).send({error: err.message});
    }
})

app.post("/api/ethereum/createCheck", async (req, res) => {
    try {
        const {Date} = req.body;
        console.log(req.body);
        //checking for date clash
        const foundTask = dateClashCheck(Date);
        if (foundTask) {
            res.status(200).send({message: "No task found"});
        }
        else {
            res.status(409).send({message: "Task exists", Task: foundTask});
        }
    } catch (error) {
        console.log(error);
    }
})

app.post("/api/ethereum/updateCheck", async (req, res) => {
    try {
        const {id, Name, Date} = req.body;
        console.log(req.body);
        const found = await dateClashCheck(Date);
        console.log("found: ", found);
        if (!found) {
            res.status(200).send({message: "Can change"})
        }
        else {
            if (Number(found.id) != id) {
                res.status(500).send({message: "Other task exist on chosen Date", Name: found.name, Id: Number(found.id) });
            }
            else {
                res.status(200).send({message: "Can change"});
            }
        }
    }
    catch (error) {
        console.log(error);
    }
});

app.get("/api/ethereum/deleteCheck/:taskId", async (req, res) => {
    try {
        const taskId = req.params.taskId;
        console.log('taskId: ', taskId);
        const tasks = await contract.methods.allTask().call();
        const task = tasks.find(task => Number(task.id)==taskId);
        console.log(task);
        if (task != undefined) {
            res.status(200).send({canDelete: true});
        }
        else {
            res.status(400).send({canDelete: false});
        }
    } catch (error) {
        console.log(error);
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at port ${PORT}`);
})