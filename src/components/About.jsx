const stack = ['JavaScript', 'TypeScript', 'React', 'Go', 'Node.js', 'PostgreSQL', 'Docker', 'Git']

export default function About() {
  return (
    <section id="about" className="about">
      <p className="section-eyebrow">./about</p>
      <p className="about__text">
        แก้ไขย่อหน้านี้ให้เป็นเรื่องราวของคุณ — เรียนอะไรมา ถนัดด้านไหน
        สนใจแก้ปัญหาแบบไหนเป็นพิเศษ เขียนสั้นๆ ให้คนอ่านรู้จักคุณใน 3-4 บรรทัดก็พอ
        ไม่ต้องยาวมาก คนดู portfolio ส่วนใหญ่ดูโปรเจกต์มากกว่าอ่านประวัติ
      </p>

      <div className="stack">
        <p className="stack__label">dependencies</p>
        <ul className="stack__list">
          {stack.map((item) => (
            <li key={item} className="stack__pill">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
