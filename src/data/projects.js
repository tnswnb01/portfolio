// แก้ไขรายการโปรเจกต์ของคุณตรงนี้ได้เลย — เพิ่ม/ลบ/แก้ตามจริง
// hash: ใส่อะไรก็ได้ 7 ตัวอักษร (แค่ให้ดูเหมือน git commit hash)
// tech: รายการ badge เทคโนโลยีที่ใช้
// demo: ใส่ null ถ้ายังไม่มี live demo

export const projects = [
  {
    hash: 'a4d9f21',
    date: '2026-07-08',
    message: 'DormMarket — ตลาดซื้อขายของมือสองสำหรับนักศึกษาในหอพัก',
    description:
      'แพลตฟอร์มซื้อขายของมือสองระหว่างนักศึกษาในหอพัก/มหาวิทยาลัยเดียวกัน มีระบบแชทเรียลไทม์ผ่าน WebSocket, trust score จากรีวิวจริง, ระบบล็อกอินแบบ JWT + Google OAuth และค้นหาสินค้าด้วยรูปภาพผ่าน CLIP embeddings',
    tech: ['Go', 'React', 'Tailwind CSS', 'PostgreSQL', 'FastAPI + CLIP'],
    github: 'https://github.com/tnswnb01/dorm-market',
    demo: null,
  },
  {
    hash: '8f3a1c2',
    date: '2026-07-03',
    message: 'เพิ่มระบบบันทึกการเดินทางทั่วไทย พร้อมแผนที่แบบปักหมุด',
    description:
      'เว็บแอปสมุดบันทึกการเดินทาง มีแผนที่ประเทศไทยแบบคลิกปักหมุด เก็บรูปถ่ายและรายละเอียดของแต่ละสถานที่ที่เคยไป ออกแบบให้ใช้งานคนเดียวแบบ local-first',
    tech: ['React', 'Go', 'Leaflet', 'REST API'],
    github: 'https://github.com/tnswnb01/thai-travel-journal',
    demo: null,
  },
  {
    hash: '2b7e901',
    date: '2026-05-12',
    message: 'ตัวอย่างโปรเจกต์ที่สอง — แก้ไข/ลบรายการนี้แล้วใส่ของจริง',
    description:
      'อธิบายสั้นๆ ว่าโปรเจกต์นี้ทำอะไร แก้ปัญหาอะไร และทำไมถึงน่าสนใจ เขียนให้คนอ่านเข้าใจได้ใน 2-3 บรรทัด',
    tech: ['Next.js', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/your-username/project-two',
    demo: 'https://your-demo-link.vercel.app',
  },
]
