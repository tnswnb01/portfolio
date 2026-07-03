# Dev Portfolio — เว็บ portfolio สไตล์ commit log

Portfolio โปรแกรมเมอร์ ธีม "git commit log" — แต่ละโปรเจกต์แสดงเหมือน commit จริง
สร้างด้วย React + Vite (ไม่มี framework หนักๆ, build เป็น static file ล้วนๆ deploy ได้ทุกที่)

## แก้ไขข้อมูลของคุณตรงไหนบ้าง

| อยากแก้อะไร | ไฟล์ |
|---|---|
| ชื่อ, คำโปรย hero | `src/components/Hero.jsx` |
| ย่อหน้า about, รายการ tech stack | `src/components/About.jsx` |
| **รายการโปรเจกต์** (สำคัญสุด) | `src/data/projects.js` |
| อีเมล/github/linkedin | `src/components/Contact.jsx` |
| สี, ฟอนต์, ระยะห่าง | `src/styles/tokens.css` (ตัวแปรสีทั้งหมดรวมไว้ที่นี่) |

เปิดไฟล์ `src/data/projects.js` แล้วแก้ตาม comment ในไฟล์ได้เลย เพิ่ม/ลบโปรเจกต์กี่อันก็ได้

## วิธีรันดูตอนพัฒนา

```bash
npm install
npm run dev
```

เปิด `http://localhost:5173`

## วิธี Deploy

### แบบที่ 1: Vercel / Netlify (ง่ายที่สุด แนะนำ)
1. Push โค้ดขึ้น GitHub
2. เข้า vercel.com หรือ netlify.com เชื่อมกับ GitHub repo
3. เลือก repo นี้ กด Deploy — เสร็จอัตโนมัติ ได้ URL ทันที ไม่ต้องตั้งค่าอะไรเพิ่ม

### แบบที่ 2: GitHub Pages
1. เปิด `vite.config.js` แก้ `base: '/'` เป็น `base: '/ชื่อ-repo-ของคุณ/'`
2. รัน `npm run build` จะได้โฟลเดอร์ `dist/`
3. ติดตั้ง `gh-pages`: `npm install -D gh-pages`
4. เพิ่มใน `package.json` -> `"scripts"`:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
5. รัน `npm run deploy`
6. ไปตั้งค่าใน GitHub repo -> Settings -> Pages -> เลือก branch `gh-pages`

เว็บจะขึ้นที่ `https://username.github.io/ชื่อ-repo-ของคุณ/`

## โครงสร้างไฟล์

```
dev-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx     ← ส่วน commit log
│   │   └── Contact.jsx
│   ├── data/
│   │   └── projects.js      ← แก้รายการโปรเจกต์ตรงนี้
│   └── styles/
│       ├── tokens.css       ← สี/ฟอนต์ทั้งหมด
│       └── app.css
```
