export default function Hero() {
  return (
    <section id="top" className="hero">
      <p className="hero__eyebrow hero--enter hero--enter-1">~/whoami</p>
      <h1 className="hero__title hero--enter hero--enter-2">
        สวัสดี ผมชื่อ <span className="hero__name">ทนงศักดิ์ วรรณบุตร</span>
        <span className="hero__cursor" />
      </h1>
      <p className="hero__subtitle hero--enter hero--enter-3">
        Full-stack Developer — สร้างเว็บแอปตั้งแต่ frontend ถึง backend เน้นโค้ดที่อ่านง่าย
        และใช้งานได้จริง
      </p>
      <div className="hero__actions hero--enter hero--enter-4">
        <a className="btn btn--primary" href="#projects">
          ดูโปรเจกต์
        </a>
        <a className="btn btn--ghost" href="#contact">
          ติดต่อ
        </a>
      </div>
    </section>
  )
}
