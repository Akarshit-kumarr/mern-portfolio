import { useRef } from 'react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { personalInfo, stats } from '../data/portfolioData'

export default function Hero() {
  const typedRef = useRef(null)
  useTypingEffect(personalInfo.typingRoles, typedRef)

  return (
    <section id="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>
      <div className="container">
        <div className="hero-grid">
          {/* Content */}
          <div className="hero-content reveal-left">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              Open to Work · Greater Noida, India
            </div>
            <h1 className="hero-name">
              Akarshit<br />Kumar
            </h1>
            <div className="hero-role-wrap">
              <span className="hero-role-prefix">I build</span>
              <span ref={typedRef} id="typed-text">MERN Stack Apps</span>
              <span className="cursor" />
            </div>
            <p className="hero-desc">
              Full-Stack Developer passionate about crafting scalable, high-performance web
              applications. Skilled in React.js, Node.js, MongoDB, and Express.js — turning
              complex problems into elegant solutions.
            </p>
            <div className="hero-buttons">
              <a href={personalInfo.hireMe} className="btn-primary">
                <span className="btn-icon">💼</span> Hire Me
              </a>
              <a href="#projects" className="btn-secondary">
                <span className="btn-icon">🚀</span> View Projects
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <span className="btn-icon">⚡</span> GitHub
              </a>
            </div>
            <div className="hero-stats">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="stat-num" data-count={s.num} data-suffix={s.suffix}>0{s.suffix}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="hero-image-wrap reveal-right">
            <div className="hero-img-container">
              <div className="hero-img-glow" />
              <div className="hero-img-border" />
              <div className="hero-img-glass">
                <img
                  src={personalInfo.profileImage}
                  alt="Akarshit Kumar — MERN Stack Developer"
                  loading="eager"
                />
              </div>
              <div className="hero-floating-badge badge-tl">
                <span className="badge-dot badge-dot-green" /> Available for Work
              </div>
              <div className="hero-floating-badge badge-br">
                <span className="badge-dot badge-dot-blue" /> MERN Stack Dev
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
