import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        about: resolve(process.cwd(), 'about.html'),
        accounts: resolve(process.cwd(), 'accounts.html'),
        employee: resolve(process.cwd(), 'employee.html'),
      },
    },
  },
})
