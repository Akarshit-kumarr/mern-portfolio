import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-badge">Experience</div>
          <h2 className="section-title">My <span>Journey</span></h2>
          <p className="section-subtitle">
            Real-world development experience through virtual internships and hands-on projects.
          </p>
        </div>
        <div className="timeline reveal">
          {experience.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-title">{exp.title}</div>
                    <div className="timeline-company">{exp.company} · {exp.type}</div>
                  </div>
                  <div className="timeline-date">{exp.date}</div>
                </div>
                <ul className="timeline-desc">
                  {exp.points.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
