import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base:'/JalRakshak/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
})
