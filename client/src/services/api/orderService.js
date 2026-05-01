import api from './axiosInstance'

/** POST /order/add */
export const createOrder = (data) => api.post('/order/add', data)

/** GET /order/all */
export const getOrders = () => api.get('/order/all')

/** PUT /order/cancel/:id */
export const cancelOrder = (id) => api.put(`/order/cancel/${id}`)

