import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  cart: []
}

const cart = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {

      const itemExists = state.cart.find((item) => item.product.id === action.payload.product.id && JSON.stringify(item.options) === JSON.stringify(action.payload.options) );
      if (itemExists) {
        itemExists.quantity++;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.cart.find((item) => item.product.id === action.payload.product.id && JSON.stringify(item.options) === JSON.stringify(action.payload.options) );
      item.quantity++;
    },
    decrementQuantity: (state, action) => {
      const item = state.cart.find((item) => item.product.id === action.payload.product.id && JSON.stringify(item.options) === JSON.stringify(action.payload.options) );
      if (item.quantity === 1) {
        const index = state.cart.findIndex((item) => item.product.id === action.payload.product.id && JSON.stringify(item.options) === JSON.stringify(action.payload.options));
        state.cart.splice(index, 1);
      } else {
        item.quantity--;
      }
    },
    removeFromCart: (state, action) => {
      const index = state.cart.findIndex((item) => item.product.id === action.payload.product.id && JSON.stringify(item.options) === JSON.stringify(action.payload.options));
      state.cart.splice(index, 1);
    },
    deleteCart: (state, action) => {
      state.cart = [];
    },
  }
})
export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  deleteCart,
} = cart.actions;

export default cart.reducer





