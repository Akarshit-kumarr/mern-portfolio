import { personalInfo } from '../data/portfolioData'

const tags = ['Problem Solver','Clean Code Advocate','Quick Learner','Team Player','Agile Workflow','Open Source Enthusiast']

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="about-grid">
          {/* Image */}
          <div className="about-img-wrap reveal-left">
            <div className="about-img-card">
              <img src={personalInfo.profileImage} alt="Akarshit Kumar" loading="lazy" />
            </div>
            <div className="about-img-badge">
              <div className="badge-num">2+</div>
              <div className="badge-label">Years Coding</div>
            </div>
          </div>

          {/* Content */}
          <div className="about-content reveal-right">
            <div className="section-badge">About Me</div>
            <h2 className="section-title">Crafting Digital <span>Experiences</span></h2>
            <p className="about-text">
              I'm a Computer Science student at Noida International University with a deep passion
              for building modern, scalable web applications. My journey began with curiosity about
              how websites work, which evolved into a full-stack skill set centered around the MERN stack.
            </p>
            <p className="about-text">
              During my internship at Codec Technologies, I integrated frontend and backend modules
              for 3+ web application features, optimized UI components for cross-device compatibility,
              and collaborated in agile workflows — giving me real-world exposure beyond academics.
            </p>
            <p className="about-text">
              I thrive at the intersection of clean code and great user experience. Whether it's
              building a responsive restaurant website or a YouTube-clone with real-time API
              integration, I approach every project with the mindset of a product engineer.
            </p>
            <div className="about-tags">
              {tags.map((t) => <span key={t} className="about-tag">{t}</span>)}
            </div>
            <div className="about-info-grid">
              <div className="about-info-item">
                <span className="about-info-label">📍 Location</span>
                <span className="about-info-value">Greater Noida, UP</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">🎓 Degree</span>
                <span className="about-info-value">B.Tech CSE (2027)</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">💼 Status</span>
                <span className="about-info-value" style={{color:'#22c55e',fontWeight:600}}>Open to Opportunities</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">📧 Email</span>
                <span className="about-info-value">{personalInfo.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
