import { useState } from 'react'

const PasswordStrengthIndicator  = () => {

const [type,setType]=useState("");
const [status,setStatus]=useState("");

const Change=(e)=>{
    let my_value=e.target.value
setType(my_value);
statuse_passWord();
}

const statuse_passWord=()=>{
if(type.length<6){
setStatus('weak')
}
else if(type.length<10){
setStatus('mediume')}
else {
setStatus('stronge')
}
}
  return (
    <>
 <h1>the  indicatore of the passWord: {status}</h1>
   <input type='text' maxLength={12} placeholder='input passWord' onClick={Change}></input>
    </>
  )
}

export default PasswordStrengthIndicator;