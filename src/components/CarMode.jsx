import React,{useState} from 'react'

const CarMode = () => {
    const [mode,setmode]=useState(true)
    const [spead,setspead]=useState(0)
    const handleChangeMode=()=>{
        setmode(!mode)
    }
    const handleSpeed=(e)=>{
     setspead(e.target.value)
    }
  return (
    <>
    <button onClick={handleChangeMode}>set car moveing</button>
 { mode?<><p>speed:{spead} km/h</p><input type="number" onChange={handleSpeed}/></>:<p>stopping</p>}
    </>
  )
}

export default CarMode
