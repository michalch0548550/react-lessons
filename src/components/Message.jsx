import useSetStateWithLogging from "../hooks/useSetStateWithLogging"

const Message=()=>{
  const [message, setMessage] = useSetStateWithLogging("");

  return (
    <div>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <p>{message}</p>
    </div>
  )
}
export default Message;