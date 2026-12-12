import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/player': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/brawlers': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
