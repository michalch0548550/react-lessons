import { useState } from "react"
const Formoftodo = ({setTodos,setisDisplayForm}) => {
     const[Title,setTitle]=useState("")
     const[Description,setDescription]=useState("")

     const handleSubmit = (e) => {
        e.preventDefault()
        const newTodo = { 
            id: Date.now(), 
            Title: Title,
            Description:Description,
            Time: new Date(),
            isCompleted : false
        }
        setTodos(prev => [...prev, newTodo])
        setTitle("")
        setDescription("")
        setisDisplayForm(false)
    }

     const handleTitleChange = (e) => {
        setTitle(e.target.value)
    }

    const handleDescChange = (e) => {
        setDescription(e.target.value)
    }

    return (
        <>
        <div>
            <form onSubmit={handleSubmit}>
            <div>
              <input value={Title} placeholder="enter a title" onChange={handleTitleChange}/>
            </div>
            <div>
            <input value={Description} placeholder="insert description" onChange={handleDescChange}/>
            </div>
             <button type="submit">add task</button>
            </form>
        </div>    
        </>
    )
}

export default Formoftodo