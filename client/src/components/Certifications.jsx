import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-badge">Certifications</div>
          <h2 className="section-title">Professional <span>Credentials</span></h2>
          <p className="section-subtitle">
            Industry-recognized simulations and certifications from Fortune 500 companies.
          </p>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card reveal">
              <div className="cert-icon">{cert.icon}</div>
              <div className="cert-info">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-year">{cert.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
