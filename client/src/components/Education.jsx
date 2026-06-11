import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="section-pad" style={{background:'var(--bg-secondary)'}}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-badge">Education</div>
          <h2 className="section-title">Academic <span>Background</span></h2>
        </div>
        <div className="timeline reveal">
          {education.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-title">{edu.degree}</div>
                    <div className="timeline-company">{edu.institution} · {edu.location}</div>
                  </div>
                  <div className="timeline-date">{edu.date}</div>
                </div>
                <ul className="timeline-desc">
                  {edu.points.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
