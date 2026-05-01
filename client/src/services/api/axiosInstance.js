import axios from 'axios'
import toast from 'react-hot-toast'

// Centralized Axios instance – all API calls go through this
const api = axios.create({
  baseURL: '/',            // Vite proxy forwards to http://localhost:3005
  withCredentials: true,   // send cookies (JWT cookie)
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// ─── Request interceptor ─────────────────────────────────────────────────────
// Attach JWT from localStorage on every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error),
)

// ─── Response interceptor ────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status  = error?.response?.status
    const message = error?.response?.data?.message || 'Something went wrong'

    if (status === 401) {
      // Token expired or invalid → clear storage and redirect
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (!window.location.pathname.includes('/login')) {
        toast.error('Session expired. Please login again.')
        window.location.href = '/login'
      }
    } else if (status === 403) {
      toast.error('Access denied.')
    } else if (status === 404) {
      // Let the calling hook handle 404 silently
    } else if (status >= 500) {
      toast.error('Server error. Please try again later.')
    } else if (message) {
      // Let individual hooks decide whether to toast
    }

    return Promise.reject(error)
  },
)

export default api
