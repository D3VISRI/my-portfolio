import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    cors: true, // Enable CORS for all origins
    allowedHosts: [
      '3f8e8b6488bd.ngrok-free.app',
      // https:///
      '*.ngrok-free.app', // Allow all ngrok-free.app subdomains
    ],
    hmr: {
      clientPort: 443 // Fix HMR when using HTTPS with ngrok
    },
  },
})
