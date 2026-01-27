import { useEffect } from "react"
 import { useState } from "react"

const MouseTracker=()=>{

 const [x,setx]=useState(0);
 const [y,sety]=useState(0);

      const  handleMouseMove= (e) => {
        setx(e.clientX)
        sety(e.clientY)
    }

    useEffect(()=>{
     window.addEventListener("mousemove",handleMouseMove)
        return ()=>{
        window.removeEventListener("mousemove",handleMouseMove);
        }
    },[])

    return(
    <>
    <h1>clientx= {x}</h1>
    <h1>clienty= {y}</h1>
    </>
    )
}
export default MouseTracker