import api from './axiosInstance'

/** GET /cart/all */
export const getCart = () => api.get('/cart/all')

/** POST /cart/add  – body: { productId, quantity } */
export const addToCart = (data) => api.post('/cart/add', data)

/** DELETE /cart/product/:id */
export const removeFromCart = (productId) => api.delete(`/cart/product/${productId}`)

/** DELETE /cart/clear */
export const clearCart = () => api.delete('/cart/clear')
