import { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { sendContactMessage } from '../services/contactService'

const contactItems = [
  { icon: '📧', label: 'Email', value: 'aakarshitkumar2@gmail.com', href: 'mailto:aakarshitkumar2@gmail.com?subject=Hiring%20Opportunity' },
  { icon: '📞', label: 'Phone', value: '+91-9897689974', href: 'tel:+919897689974' },
  { icon: '💻', label: 'GitHub', value: 'github.com/Akarshit-kumarr', href: 'https://github.com/Akarshit-kumarr' },
  { icon: '🔗', label: 'LinkedIn', value: 'Connect with me', href: 'https://linkedin.com/in/akarshit-kumar' },
]

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value })

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.message) {
      alert('Please fill in all required fields.')
      return
    }
    setLoading(true)
    try {
      await sendContactMessage({
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        subject: form.subject || 'Portfolio Inquiry',
        message: form.message,
      })
      setStatus('success')
      setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' })
    } catch {
      // Fallback to mailto
      const subj = form.subject || 'Portfolio Inquiry'
      const body = `From: ${form.firstName} ${form.lastName}\nEmail: ${form.email}\n\n${form.message}`
      window.location.href = `mailto:aakarshitkumar2@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`
      setStatus('success')
    }
    setLoading(false)
    setTimeout(() => setStatus(''), 5000)
  }

  return (
    <section id="contact" className="section-pad" style={{background:'var(--bg-secondary)'}}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-badge">Contact</div>
          <h2 className="section-title">Let's Build <span>Something</span></h2>
          <p className="section-subtitle">
            Open to full-time roles, freelance projects, and collaborative opportunities.
          </p>
        </div>
        <div className="contact-grid">
          {/* Left — Info */}
          <div className="contact-info reveal-left">
            <div className="contact-profile">
              <div className="contact-avatar">
                <img src={personalInfo.profileImage} alt="Akarshit Kumar" loading="lazy" />
              </div>
              <div>
                <div className="contact-profile-name">Akarshit Kumar</div>
                <div className="contact-profile-role">MERN Stack Developer · Open to Work</div>
              </div>
            </div>
            {contactItems.map((item) => (
              <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer" className="contact-item">
                <div className="contact-item-icon">{item.icon}</div>
                <div>
                  <div className="contact-item-label">{item.label}</div>
                  <div className="contact-item-value">{item.value}</div>
                </div>
              </a>
            ))}
            <a href={personalInfo.hireMe} className="btn-primary" style={{justifyContent:'center',marginTop:'0.5rem'}}>
              💼 Hire Me — Open Email
            </a>
          </div>

          {/* Right — Form */}
          <div className="contact-form-wrap reveal-right">
            <div className="form-title">Send a Message</div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" className="form-input" placeholder="John" value={form.firstName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" className="form-input" placeholder="Doe" value={form.lastName} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input type="email" id="email" className="form-input" placeholder="john@company.com" value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input type="text" id="subject" className="form-input" placeholder="Job Opportunity / Project Collaboration" value={form.subject} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea id="message" className="form-textarea" placeholder="Tell me about the opportunity..." value={form.message} onChange={handleChange} />
            </div>
            <button className="form-submit" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message →'}
            </button>
            {status === 'success' && (
              <div className="form-success show">
                ✅ Message sent! Akarshit will get back to you soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
