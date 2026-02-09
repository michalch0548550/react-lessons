import useToggle from "../hooks/useToggle  ";

const Mode=()=>{
  const [isOn, toggle] = useToggle();

  return (
    <div>
      <p>Mode: {isOn ? "On" : "Off"}</p>
      <button onClick={toggle}>Change Mode</button>
    </div>
  )
}

export default Mode;