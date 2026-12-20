import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  publicDir: 'static',
  server: {
    host: '127.0.0.1',
    port: 15487,
    strictPort: true,
    proxy: { '/api.php': { target: 'http://127.0.0.1:18487', changeOrigin: true } },
  },
  plugins: [react()],
})
