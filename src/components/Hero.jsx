export default function Hero() {
  return (
    <section id="top" className="hero">
      <h1 className="hero__title">
        สวัสดี ผมชื่อ <span className="hero__name">[ทนงศักดิ์ วรรณบุตร]</span>
        <span className="hero__cursor" aria-hidden="true" />
      </h1>
      <p className="hero__subtitle">
        Full-stack Developer — สร้างเว็บแอปตั้งแต่ frontend ถึง backend เน้นโค้ดที่อ่านง่าย
        และใช้งานได้จริง
      </p>
      <div className="hero__actions">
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
