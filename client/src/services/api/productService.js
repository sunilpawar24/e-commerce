import api from './axiosInstance'

/** GET /product/all */
export const getAllProducts = () => api.get('/product/all')

/** GET /product/:id */
export const getProductById = (id) => api.get(`/product/${id}`)

/** POST /product/add  (admin) */
export const createProduct = (data) => api.post('/product/add', data)

/** PUT /product/:id  (admin) */
export const updateProduct = (id, data) => api.put(`/product/${id}`, data)

/** DELETE /product/:id  (admin) */
export const deleteProduct = (id) => api.delete(`/product/${id}`)

/** PUT /product/update-stock/:id  (admin) – body: { stock } */
export const updateStock = (id, data) => api.put(`/product/update-stock/${id}`, data)
