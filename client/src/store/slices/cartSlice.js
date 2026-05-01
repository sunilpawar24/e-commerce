import { createSlice } from '@reduxjs/toolkit'

// Cart items shape: [{ productId, quantity, product }]
const initialState = {
  items:     [],
  itemCount: 0,
  total:     0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart: (state, action) => {
      // action.payload = { message: "...", cart: { items: [...] } }
      const cartData = action.payload?.cart || action.payload || {}
      state.items     = cartData.items || []
      state.itemCount = state.items.reduce((n, i) => n + (i.quantity || 1), 0)
      state.total     = state.items.reduce((sum, i) => {
        const price = i.productId?.price || 0
        const disc  = i.productId?.discount || 0
        const net   = price - (price * (disc / 100))
        return sum + net * (i.quantity || 1)
      }, 0)
    },
    clearCart: (state) => {
      state.items     = []
      state.itemCount = 0
      state.total     = 0
    },
  },
})

export const { setCart, clearCart } = cartSlice.actions

export const selectCartItems     = (state) => state.cart.items
export const selectCartItemCount = (state) => state.cart.itemCount
export const selectCartTotal     = (state) => state.cart.total

export default cartSlice.reducer
