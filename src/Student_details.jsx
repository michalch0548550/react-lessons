import React from 'react'

const Student_details = (props) => {
    const exs=()=>{
        adjective();
       props.exit();
        console.log( "Student name: "+props.name)
        console.log("Exiting time at: " +new Date().toLocaleTimeString())
    }
    const adjective=()=>{
        if(props.avg>90){
            console.log("תלמיד מצטין")
        }
        if(props.avg<60){
            console.log("טעון שיפור")
        }
    }
  return (
    <div>
        <h1>my details</h1>
        <p>the name :{props.name}  the id :{props.id}  the class : {props.class}  the avg : {props.avg}</p>
        <button style={{color:"white", backgroundColor:"red"}} onClick={exs}>ליציאה</button>
           
    </div>
  )
}

export default Student_details



