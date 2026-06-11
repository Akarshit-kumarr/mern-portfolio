import { skillCategories } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-badge">Technical Skills</div>
          <h2 className="section-title">What I Work <span>With</span></h2>
          <p className="section-subtitle">
            A curated stack built through hands-on projects, internships, and continuous learning.
          </p>
        </div>
        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div key={i} className="skill-category-card reveal">
              <div className="skill-cat-icon">{cat.icon}</div>
              <div className="skill-cat-title">{cat.title}</div>
              <div className="skill-pills">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
