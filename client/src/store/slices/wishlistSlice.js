import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [], // array of productId strings
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addWishlistItem: (state, action) => {
      if (!state.items.includes(action.payload)) {
        state.items.push(action.payload)
      }
    },
    removeWishlistItem: (state, action) => {
      state.items = state.items.filter((id) => id !== action.payload)
    },
    setWishlist: (state, action) => {
      state.items = action.payload
    },
    clearWishlist: (state) => {
      state.items = []
    },
  },
})

export const { addWishlistItem, removeWishlistItem, setWishlist, clearWishlist } =
  wishlistSlice.actions

export const selectWishlistItems = (state) => state.wishlist.items

export default wishlistSlice.reducer
