import { projects } from '../data/projects'

function CommitCard({ project }) {
  return (
    <article className="commit-row reveal">
      <div className="commit-row__graph" aria-hidden="true">
        <span className="commit-row__dot" />
      </div>
      <div className="commit">
        <div className="commit__meta">
          <span className="commit__hash">commit {project.hash}</span>
          <span className="commit__date">{project.date}</span>
        </div>
        <p className="commit__message">{project.message}</p>
        <p className="commit__description">{project.description}</p>
        <ul className="commit__stat">
          {project.tech.map((t) => (
            <li key={t} className="commit__stat-item">
              +{t}
            </li>
          ))}
        </ul>
        <div className="commit__links">
          <a href={project.github} target="_blank" rel="noreferrer">
            → view code
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              → live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects reveal">
      <p className="section-eyebrow">./projects</p>
      <p className="projects__intro">
        git log --oneline — โปรเจกต์ที่ทำมา เรียงจากล่าสุด
      </p>
      <div className="commit-log">
        {projects.map((p) => (
          <CommitCard key={p.hash} project={p} />
        ))}
      </div>
    </section>
  )
}
