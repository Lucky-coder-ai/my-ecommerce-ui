// features/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
    showCart: false         // ✅ must exist and be an array
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.cartItems.find((item) => item.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cartItems.push({ ...product, qty: 1 });
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      state.cartItems = state.cartItems.filter((item) => item.id !== id);
    },
    clearCart(state) {
      state.cartItems = [];
    },
    toggleCart(state) {
        state.showCart = !state.showCart
    }
  }
});

export const { addToCart, removeFromCart, clearCart, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
