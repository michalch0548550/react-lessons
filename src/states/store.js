import { configureStore } from '@reduxjs/toolkit'
import view_message from "./view_message"

export const store = configureStore({
  reducer: {
   MessageChange:view_message
  }
})




