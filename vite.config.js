import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // WSL2 환경에서 Windows 호스트가 접속할 수 있도록 모든 인터페이스에 바인딩
    host: true,
    port: 5173,
    strictPort: true,
  },
})
