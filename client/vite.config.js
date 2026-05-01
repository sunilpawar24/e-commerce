import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Force restart
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3002,
    proxy: {
      '^/user/.*': { target: 'http://localhost:3005', changeOrigin: true },
      '^/product/.*': { target: 'http://localhost:3005', changeOrigin: true },
      '^/cart/.*': { target: 'http://localhost:3005', changeOrigin: true },
      '^/order/.*': { target: 'http://localhost:3005', changeOrigin: true },
      '^/wishlist/.*': { target: 'http://localhost:3005', changeOrigin: true },
      '^/admin/.*': { target: 'http://localhost:3005', changeOrigin: true },
    },
  },
})
