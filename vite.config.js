import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 username.github.io/hans_cv/ 時 production 用 '/hans_cv/'
// 若 repo 名為 username.github.io 則改為 base: '/'
export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/hans_cv/' : '/',
})
