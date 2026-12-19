import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from the domain root (amaanmemon.me), so base stays '/'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
