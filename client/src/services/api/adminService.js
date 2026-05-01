import api from './axiosInstance'

/** GET /admin/all/user */
export const getAllUsers = () => api.get('/admin/all/user')

/** DELETE /admin/user/:id */
export const deleteUser = (id) => api.delete(`/admin/user/${id}`)

/** PUT /admin/user/:id/role – body: { role } */
export const updateUserRole = (id, data) => api.put(`/admin/user/${id}/role`, data)

/** GET /admin/all/orders */
export const getAllOrders = () => api.get('/admin/all/orders')

/** PUT /admin/order/:id/status – body: { status } */
export const updateOrderStatus = (id, data) => api.put(`/admin/order/${id}/status`, data)
