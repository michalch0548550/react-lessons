import React from 'react'
import { use } from 'react'
import  {useState} from 'react'

const Statuse_of_screen = () => {
    const [Light,setIslight]=useState(true)
    const change_statuse=()=>{
        setIslight(!Light)
    }
  return (
    <>  
<h1>the statuse of screen {Light? "light" : "dark"}</h1>
<button onClick={change_statuse}> to change statuse</button>
    </>
  )
}
export default Statuse_of_screen;