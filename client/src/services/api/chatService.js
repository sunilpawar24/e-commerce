import api from './axiosInstance'

/** POST /bot/chat – body: { message } */
export const sendMessageToBot = (data) => api.post('/bot/chat', data)
