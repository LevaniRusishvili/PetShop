// src/store/slices/clientSlice.ts
import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface ClientState {
  activePage: string;
  wishlist: number[];
  cart: number[];
}

const initialState: ClientState = {
  activePage: "Home",
  wishlist: [],
  cart: [],
};

const clientSlice = createSlice({
  name: "client",
  initialState,
  reducers: {
    setActivePage: (state, action: PayloadAction<string>) => {
      state.activePage = action.payload;
    },
    addToWishlist: (state, action: PayloadAction<number>) => {
      if (!state.wishlist.includes(action.payload)) {
        state.wishlist.push(action.payload);
      }
    },
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.wishlist = state.wishlist.filter((id) => id !== action.payload);
    },
    addToCart: (state, action: PayloadAction<number>) => {
      if (!state.cart.includes(action.payload)) {
        state.cart.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((id) => id !== action.payload);
    },
    toggleWishlist: (state, action: PayloadAction<number>) => {
      if (state.wishlist.includes(action.payload)) {
        state.wishlist = state.wishlist.filter((id) => id !== action.payload);
      } else {
        state.wishlist.push(action.payload);
      }
    },
    toggleCart: (state, action: PayloadAction<number>) => {
      if (state.cart.includes(action.payload)) {
        state.cart = state.cart.filter((id) => id !== action.payload);
      } else {
        state.cart.push(action.payload);
      }
    },

    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  setActivePage,
  addToWishlist,
  removeFromWishlist,
  addToCart,
  removeFromCart,
  toggleWishlist,
  toggleCart,
  clearCart,
} = clientSlice.actions;

export default clientSlice.reducer;
