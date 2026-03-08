import React, { useEffect, useState } from 'react'
import { getAllTasks, insertTask, updateTask,deleteTask } from '../services/task'
function Tasks() {
    const [tasksList, setTasksList] = useState([])

    useEffect(() => {
        fetchingData()
    }, [])

    const fetchingData = async () => {
        try {
            const tasks = await getAllTasks()
            setTasksList(tasks)
        }
        catch (err) {
            throw err
        }
    }

    const handleInsertStudent = async () => {
        const taskDetails = { id: 5, title: "aws", completed: "false" }
        try {
            const newTask = await insertTask(taskDetails)
            setTasksList(prev => [...prev, newTask])
        } catch (error) {
            console.log("error occured at create tasks", error.message)
        }
    }

    const handleEditStudent = async (id = 5) => {
        const taskDetails = { id: 10, title: "node" }
        try {
            const upodatedTask = await updateTask(id, taskDetails)
            setTasksList(prev => prev.map(s => s.id === id ? upodatedTask : s))
        } catch (error) {
            console.log("error occured at updsate task", error.message)
        }
    }

    const handleDelete  = async (id=5) => {
        try {
            await deleteTask(id)
            setTasksList(prev => prev.filter(s => s.id !== id ))
        } catch (error) {
            console.log("error occured at delete task", error.message)
        }
    }


    return (
        <>
            <div>
                <h2>Hello Task</h2>
                <button onClick={handleInsertStudent}>Add Student</button>
                {
                    tasksList.map(s => (
                        <div key={s.id}>
                            <h3>id: {s.id}</h3>
                            <h4>title: {s.title}</h4>
                            <h5>completed :{s.completed ? "true": "false"}</h5>
                            <div>
                                <button onClick={() => handleEditStudent(s.id)}>Edit</button>
                                <button onClick={() => handleDelete(s.id)}>Delete</button>
                            </div>

                        </div>
                    ))
                }

            </div >
        </>
    )
}

export default Tasks