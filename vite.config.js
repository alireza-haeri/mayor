import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages این ریپو به‌صورت project site روی مسیر /mayor/ سرو می‌شود.
// در حالت dev مسیر ریشه باقی می‌ماند تا اجرای لوکال ساده باشد؛
// در build می‌توان با VITE_GITHUB_PAGES_BASE مسیر دیگری (مثلاً دامنه سفارشی /) گذاشت.
const githubPagesBase = process.env.VITE_GITHUB_PAGES_BASE || '/mayor/'

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? githubPagesBase : '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    allowedHosts: ['.e2b.app', 'localhost', '127.0.0.1'],
  },
}))
