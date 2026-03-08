import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: ""
}

const view_message=createSlice({
   name:'MessageChange',
     initialState,
     reducers:{
        change:(state,action)=>{
            state.value = action.payload
        }
     }
})

export const {change} = view_message.actions

export const selectVal = (state) => state.MessageChange.value

export default view_message.reducer