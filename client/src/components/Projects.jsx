import { useState } from 'react'
import { projects } from '../data/portfolioData'

const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'React', value: 'react' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend', value: 'frontend' },
]

export default function Projects() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? projects
    : projects.filter((p) => p.category.includes(active))

  return (
    <section id="projects" className="section-pad" style={{background:'var(--bg-secondary)'}}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-badge">Featured Projects</div>
          <h2 className="section-title">Things I've <span>Built</span></h2>
          <p className="section-subtitle">
            Real-world projects showcasing full-stack skills, API integration, and modern UI design.
          </p>
        </div>

        <div className="project-filter reveal">
          {filters.map((f) => (
            <button
              key={f.value}
              className={`filter-btn${active === f.value ? ' active' : ''}`}
              onClick={() => setActive(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((p) => (
            <div key={p.id} className="project-card reveal">
              <div className="project-img" style={{fontSize:'3rem'}}>{p.emoji}</div>
              <div className="project-body">
                <div className="project-tags">
                  {p.tags.map((t) => <span key={t} className="project-tag">{t}</span>)}
                </div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.description}</div>
                <div className="project-tech">
                  {p.tech.map((t) => <span key={t} className="tech-badge">{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary">
                    ⚡ GitHub
                  </a>
                  <a href={p.demo} className="project-link project-link-secondary">
                    🔗 Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
