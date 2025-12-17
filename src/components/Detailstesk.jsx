
const Detailstesk = ({task,setTodos}) => {
const {Time,Title,Description,id,isCompleted }=task
    
    const handleCompleteTask=()=>{
    setTodos((prevs)=>
           prevs.map(item => item.id === id ? {...item, isCompleted: true} : item)
    )
    }

    return (
        <>
  <div style={{ textDecoration: isCompleted ? "line-through" : "none" }}>
    <h2>{Title}</h2>
        <input checked={isCompleted} onChange={handleCompleteTask} type="checkbox"/>
        <p>Description: {Description}</p>
        <p>start time: {Time.toString()}</p>
</div>
        </>
    )
    }

export default Detailstesk

