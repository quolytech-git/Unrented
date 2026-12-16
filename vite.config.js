import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  publicDir: 'static',
  base: '/unrented/',
  server: { proxy: { '/unrented/api.php': { target: 'http://127.0.0.1:18487', changeOrigin: true, rewrite: path => path.slice(9) } } },
  plugins: [react()],
})
