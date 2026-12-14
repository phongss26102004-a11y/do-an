import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
  },
  // sockjs-client (dùng trong CandidateChat) tham chiếu biến `global` của Node
  define: {
    global: 'window',
  }
})
