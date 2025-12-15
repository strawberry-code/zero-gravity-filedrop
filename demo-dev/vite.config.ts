import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Import directly from source for hot reload
      '@strawberry-code/zero-gravity-filedrop': path.resolve(__dirname, '../src'),
    },
  },
})
