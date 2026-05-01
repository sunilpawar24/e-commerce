import { createSlice } from '@reduxjs/toolkit'

// Persist user/token from localStorage on page load
const getStoredUser = () => {
  try {
    const user = localStorage.getItem('user')
    if (!user || user === 'undefined') return null
    return JSON.parse(user)
  } catch (err) {
    return null
  }
}

const storedToken = localStorage.getItem('token')

const initialState = {
  user:  getStoredUser(),
  token: storedToken && storedToken !== 'undefined' ? storedToken : null,
  isAuthenticated: !!storedToken && storedToken !== 'undefined',
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload
      state.user            = user
      state.token           = token
      state.isAuthenticated = true
      if (user)  localStorage.setItem('user',  JSON.stringify(user))
      if (token) localStorage.setItem('token', token)
    },
    clearCredentials: (state) => {
      state.user            = null
      state.token           = null
      state.isAuthenticated = false
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload }
      localStorage.setItem('user', JSON.stringify(state.user))
    },
  },
})

export const { setCredentials, clearCredentials, updateUser } = authSlice.actions

// Selectors
export const selectUser            = (state) => state.auth.user
export const selectToken           = (state) => state.auth.token
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectIsAdmin         = (state) => state.auth.user?.role === 'admin'

export default authSlice.reducer
