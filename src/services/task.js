import apiClient from '../services/apiClient'
const getAllTasks=async ()=>{
try
{
const result= await apiClient.get("/tasks")
    return result.data
}
catch(err){
   throw err
}
}

const insertTask=async (newTask)=>{
try
{
 const result= await apiClient.post("/tasks",newTask)
    return result.data
}
catch(err){
   throw err
}
}

const updateTask = async (id, TasktDetails) => {
    try {
      const res = await apiClient.put(`/tasks/${id}`, TasktDetails)
      return res.data
    } catch (error) {
        throw error
    }
}

const deleteTask = async (id) => {
    try {
        await apiClient.delete(`/tasks/${id}`)
    } catch (error) {
        throw error
    }
}

export {getAllTasks,insertTask,updateTask,deleteTask}



