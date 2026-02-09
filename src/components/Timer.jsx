import useTimer from "../hooks/useTimer"

const Timer=()=>{
  const count = useTimer(0, 3000);

    return(<>
     <div>
       <h2>Timer</h2>
       <p>Count: {count}</p>
     </div>
    </>)
}

 export default Timer


