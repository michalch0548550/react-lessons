import React from 'react'
import Student_details from './Student_details'

const School = () => {
    let students=[
{name:'Chaim',id:111,class:14,avg:50},
{name:'Michal',id:222,class:14,avg:100},
{name:'Hodaya',id:333,class:14,avg:90},
{name:'Shany',id:444,class:14,avg:80}
]
const exit=()=>{
console.log("השער נפתח")
};
  return (
    <div>
{students.map(s=>
    <Student_details key={s.id} name={s.name} id={s.id} class={s.class} avg={s.avg} exit={exit}  />
)}

    </div>
  )
}

export default School


;