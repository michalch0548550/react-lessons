import { useSelector } from "react-redux"
import { selectVal } from '../states/view_message' 
export const Message = () => {

const val=useSelector(selectVal)

  return (
    <>
    <h1>{val}</h1>
   </>
  )
}



