import { configureStore, createReducer } from "@reduxjs/toolkit";
import counterReducer from './features/conterSlice';
import cartReducer from "./features/cartSlice";

export default configureStore({
    reducer:{
        counter: counterReducer, 
        cart: cartReducer
    }
})