import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// GitHub Pages 部署在子路径下，其余环境（Vercel / 本地）使用根路径
const isGitHubPages = process.env.DEPLOY_TARGET === 'GH_PAGES'

export default defineConfig({
  base: isGitHubPages ? '/resume-website/' : '/',
  build: {
    outDir: 'dist'
  },
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
})
