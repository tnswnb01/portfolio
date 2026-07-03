import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ถ้า deploy ไป GitHub Pages แบบ https://username.github.io/repo-name/
// ให้เปลี่ยน base เป็น '/repo-name/' (ใส่ชื่อ repo ของคุณ)
// ถ้า deploy ไป Vercel/Netlify หรือ custom domain ให้ใช้ '/' ตามเดิม
export default defineConfig({
  plugins: [react()],
  base: '/',
})
