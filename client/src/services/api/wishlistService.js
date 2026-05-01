import api from './axiosInstance'

/** POST /wishlist/add – body: { productId } */
export const addToWishlist = (data) => api.post('/wishlist/add', data)

/** DELETE /wishlist/product/:id */
export const removeFromWishlist = (id) => api.delete(`/wishlist/product/${id}`)

/** GET /wishlist/all */
export const getWishlist = () => api.get('/wishlist/all')
