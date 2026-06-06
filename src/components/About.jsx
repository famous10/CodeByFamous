import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutScene from './AboutScene'
import famousImg from '../assets/famous.jpeg'

gsap.registerPlugin(ScrollTrigger)

const badges = [
  { icon: '⚛️', label: 'React.js' },
  { icon: '💚', label: 'Vue.js' },
  { icon: '🔺', label: 'Angular 10' },
  { icon: '▲', label: 'Next.js' },
  { icon: '📱', label: 'React Native' },
  { icon: '🛢️', label: 'Node.js' },
  { icon: '🔵', label: 'ASP.NET / C#' },
  { icon: '⚡', label: 'SignalR / Socket.io' },
  { icon: '🗄️', label: 'MS SQL Server' },
  { icon: '🔀', label: 'Redux / Context API' },
  { icon: '🐙', label: 'Git & GitHub' },
  { icon: '🤖', label: 'Claude / Kiro AI' },
]

export default function About() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const sceneRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sceneRef.current, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      })

      gsap.from(contentRef.current.children, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          {/* Left — Photo + 3D Scene stacked */}
          <div className="about-3d" ref={sceneRef} style={{ position: 'relative', overflow: 'visible', border: 'none', background: 'transparent' }}>
            {/* 3D Scene background card */}
            <div style={{
              height: '300px',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              marginBottom: '20px',
              position: 'relative'
            }}>
              <AboutScene />
            </div>

            {/* Profile photo card */}
            <div className="about-photo-card">
              <img
                src={famousImg}
                alt="Famous O. Osifo"
                className="about-photo-img"
              />
              <div className="about-photo-info">
                <div className="about-photo-name">Famous O. Osifo</div>
                <div className="about-photo-title">Full Stack Developer</div>
                <div className="about-photo-location">📍 Lagos, Nigeria</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="about-content" ref={contentRef}>
            <div className="tag">✦ About Me</div>

            <h2 className="section-title">
              Crafting digital worlds with{' '}
              <span className="gradient-text">code & creativity</span>
            </h2>

            <p className="about-text">
              I&apos;m <strong style={{color:'#fff'}}>Famous O. Osifo</strong>, a results-driven Full Stack Developer
              with 6+ years of experience delivering scalable, user-centric web and mobile
              applications across the complete development lifecycle — from architecture to deployment.
            </p>

            <p className="about-text">
              I&apos;ve built and maintained enterprise-grade platforms at <strong style={{color:'#fff'}}>Sterling Bank</strong>{' '}
              via Uridium Technologies, working across React.js, Vue.js, Angular, Node.js, ASP.NET, and C#.
              My work spans fintech, HRM/CRM systems, real-time chat, mobile apps, and e-commerce.
            </p>

            <p className="about-text">
              I&apos;m a collaborative team player with a passion for clean code, performance optimisation,
              and translating complex requirements into elegant high-quality solutions. Based in{' '}
              <strong style={{color:'#fff'}}>Lagos, Nigeria</strong>. 🇳🇬
            </p>

            <div className="about-badges">
              {badges.map(({ icon, label }) => (
                <span key={label} className="badge">
                  {icon} {label}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={e => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                🤝 Work Together
              </a>
              <a
                href="#"
                className="btn btn-outline"
                onClick={e => e.preventDefault()}
              >
                📄 Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
