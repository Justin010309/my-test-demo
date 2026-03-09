import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: '/my-vue-app/', // 设置打包后项目访问
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  // 自定义本地前端服务端口
  server: {
    port: 4000,
    open: true
  }
})
