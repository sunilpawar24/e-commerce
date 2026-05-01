import api from './axiosInstance'

/** POST /user/register */
export const registerUser = (data) => api.post('/user/register', data)

/** POST /user/login */
export const loginUser = (data) => api.post('/user/login', data)

/** GET /user/profile */
export const getProfile = () => api.get('/user/profile')

/** GET /user/logout */
export const logoutUser = () => api.get('/user/logout')

/** PUT /user/update */
export const updateProfile = (data) => api.put('/user/update', data)

/** POST /user/forget-password */
export const forgotPassword = (data) => api.post('/user/forget-password', data)

/** POST /user/reset-password/:token */
export const resetPassword = (token, data) =>
  api.post(`/user/reset-password/${token}`, data)
