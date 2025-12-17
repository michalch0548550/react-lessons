import React from "react"
import Detailstesk from "./Detailstesk"
const Showtodo = ({Todos,setTodos}) => {

    return (
        <>
        <div>
                    <h1>Tasks list</h1>
          <div>
             {Todos?.map(task=>(
            <Detailstesk 
            key={task.id} 
            task={task} 
            setTodos={setTodos}
           />
           ))}
          </div>
        </div>
        </>
    )
    }
export default Showtodo