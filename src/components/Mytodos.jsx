import { useState } from 'react';
import Formoftodo from './Formoftodo'
import Showtodo from "./Showtodo";

const Mytodos = () => {
    const [Todos, setTodos] = useState([])
    const [isDisplayForm,setisDisplayForm]=useState(false);

    return (
     <div>
        {
    isDisplayForm? (
    <Formoftodo setTodos={setTodos} setisDisplayForm={setisDisplayForm}/>
):(
    <>
    <button onClick={()=>{setisDisplayForm(true)}}>open form</button>
    <Showtodo Todos={Todos} setTodos={setTodos}/>
    </>
)
        }
     </div>
    )
}
export default Mytodos
