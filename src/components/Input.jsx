import { useState } from "react"

const Input = () => {
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
   const change_name=(e)=>{
     setName(e.target.value);
   }
   const change_email=(e)=>{
     setEmail(e.target.value);
   }
  return (
<div>
    <h1>the name: {name}</h1>
    <h1>the email: {email}</h1>
    <input  placeholder='input your name' onBlur={change_name}></input>
    <input  placeholder='input your eamail' onBlur={change_email}></input>
</div>

  )}
export default Input;