import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      // fastRefresh 属性在 @vitejs/plugin-react 中已弃用，React Fast Refresh 默认启用
    }),
  ],
  server: {
    port: 3000,
    open: true,
    hmr: {
      overlay: true,
    },
    watch: {
      usePolling: false,
      interval: 100,
    },
  },
  css: {
    devSourcemap: true,
  },
  build: {
    sourcemap: true,
  },
})
