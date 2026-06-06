import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const contactLinks = [
  {
    icon: '📧',
    label: 'Email',
    value: 'famous0814@gmail.com',
    href: 'mailto:famous0814@gmail.com',
  },
  {
    icon: '📱',
    label: 'WhatsApp',
    value: '+234 814 191 1858',
    href: 'https://wa.me/2348141911858',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/famous10',
    href: 'https://github.com/famous10',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/osifo-osayame-8b6745295',
    href: 'https://www.linkedin.com/in/osifo-osayame-8b6745295/',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'Lagos, Nigeria',
    href: '#',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current.children, {
        x: -40, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      })
      gsap.from(rightRef.current, {
        x: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      })
    })
    return () => ctx.revert()
  }, [])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Simulate send
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="container">
        <div className="contact-inner">
          {/* Left */}
          <div className="contact-info" ref={leftRef}>
            <div className="tag">✦ Contact</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Let&apos;s Work <span className="gradient-text">Together</span>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: '0 0 40px' }}>
              I&apos;m open to new opportunities, freelance projects, and collaborations.
              Feel free to reach out — I&apos;d love to hear from you.
            </p>

            <div className="contact-links">
              {contactLinks.map(({ icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="contact-link-item"
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  onClick={href === '#' ? e => e.preventDefault() : undefined}
                >
                  <div className="contact-link-icon">{icon}</div>
                  <div className="contact-link-info">
                    <div className="contact-link-label">{label}</div>
                    <div className="contact-link-value">{value}</div>
                  </div>
                  <span style={{ color: 'var(--text-dim)', marginLeft: 'auto' }}>→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div ref={rightRef}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: 28 }}>
                Send a Message 💬
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  className="form-input"
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  name="message"
                  placeholder="Tell me about your project or idea..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary form-submit">
                <span>🚀</span> Send Message
              </button>

              {sent && (
                <div className="form-success">
                  <span>✅</span>
                  Message sent! I&apos;ll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
