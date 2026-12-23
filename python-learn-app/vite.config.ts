import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.PYQUEST_BASE || '/',
  plugins: [react()],
  server: { host: true, port: 5173 },
  optimizeDeps: { exclude: ['pyodide'] }
})
