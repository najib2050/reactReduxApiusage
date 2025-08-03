import { configureStore } from "@reduxjs/toolkit";
import { movieApiSlice } from "../feature/api/ApiSlice";


export const store=configureStore({
   reducer:{
      [movieApiSlice.reducerPath]:movieApiSlice.reducer
   },
   middleware:(getDefaultMiddleware)=>{
      return getDefaultMiddleware().concat(movieApiSlice.middleware)
   }
})
// setupListeners(store.dispatch);