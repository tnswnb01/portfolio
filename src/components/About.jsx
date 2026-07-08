const stack = [
  "JavaScript",
  "TypeScript",
  "React",
  "Go",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "Git",
];

export default function About() {
  return (
    <section id="about" className="about reveal">
      <p className="section-eyebrow">./about</p>
      <p className="about__text">
        Software Engineer จบวิทยาการคอมพิวเตอร์ มหาวิทยาลัยเกษตรศาสตร์ ถนัดงาน
        full-stack ตั้งแต่ frontend ถึง backend
        ชอบเขียนโค้ดที่คนอื่นอ่านแล้วเข้าใจง่าย ไม่ใช่แค่รันได้
      </p>

      <div className="stack">
        <p className="stack__label">dependencies</p>
        <ul className="stack__list">
          {stack.map((item, i) => (
            <li
              key={item}
              className="stack__pill"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
