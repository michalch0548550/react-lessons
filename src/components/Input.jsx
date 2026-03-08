import { useDispatch, useSelector } from "react-redux"
import {selectVal,change} from '../states/view_message'

   
export const Input = () => {

    const dispatch=useDispatch()

    const handelOnBlur=(e)=>{
       dispatch(change(e.target.value))
    }


  return (<>
  <h1>insert input value</h1>
    <input onBlur={handelOnBlur}>

    </input>
  </>
    
  )
}









