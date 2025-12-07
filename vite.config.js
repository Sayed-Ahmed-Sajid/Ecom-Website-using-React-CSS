import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Ecom-Website-using-React-CSS/',   // <-- এখানে তোমার repo নাম
})
