import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import HeroScene from './HeroScene'
import famousImg from '../assets/famous.jpeg'

const TYPED_STRINGS = [
  'Full Stack Developer',
  'Frontend Engineer',
  'React / Vue / Angular',
  'Mobile App Developer',
]

export default function Hero() {
  const contentRef = useRef(null)
  const greetingRef = useRef(null)
  const nameRef = useRef(null)
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const statsRef = useRef(null)

  const [typedText, setTypedText] = useState('')
  const [stringIndex, setStringIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  // Typing animation
  useEffect(() => {
    const current = TYPED_STRINGS[stringIndex]
    let timeout

    if (!deleting && charIndex <= current.length) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, charIndex))
        setCharIndex(c => c + 1)
      }, 70)
    } else if (!deleting && charIndex > current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, charIndex))
        setCharIndex(c => c - 1)
      }, 40)
    } else {
      setDeleting(false)
      setStringIndex(i => (i + 1) % TYPED_STRINGS.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, stringIndex])

  // GSAP entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.2 })
      tl.from(greetingRef.current, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(nameRef.current, { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .from(titleRef.current, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .from(descRef.current, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from(statsRef.current, { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')

      // Photo entrance
      gsap.from('.hero-photo-wrap', {
        scale: 0.8, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 2.6
      })
      gsap.from('.float-chip', {
        scale: 0, opacity: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(1.7)', delay: 3.2
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="hero-section">
      {/* 3D Background */}
      <div className="hero-canvas">
        <HeroScene />
      </div>

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at 60% 50%, transparent 30%, var(--bg) 80%)',
        pointerEvents: 'none'
      }} />

      <div className="hero-content">
        {/* Left Content */}
        <div className="hero-left">
          <div ref={greetingRef} className="hero-greeting">
            <span className="wave">👋</span>
            Hi there, I&apos;m
          </div>

          <h1 ref={nameRef} className="hero-name">
            Famous <span className="gradient-text">Osifo</span>
          </h1>

          <div ref={titleRef} className="hero-title">
            <span style={{ color: 'var(--text-muted)' }}>I&apos;m a </span>
            <span className="gradient-text">{typedText}</span>
            <span className="typed-cursor" />
          </div>

          <p ref={descRef} className="hero-desc">
            Results-driven Full Stack Developer with 6+ years of experience delivering
            scalable, user-centric web and mobile applications — from architecture
            to deployment. Based in Lagos, Nigeria.
          </p>

          <div ref={ctaRef} className="hero-cta">
            <a href="#projects" className="btn btn-primary" onClick={e => {
              e.preventDefault()
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              <span>🚀</span> View My Work
            </a>
            <a href="#contact" className="btn btn-outline" onClick={e => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              <span>💬</span> Let&apos;s Talk
            </a>
          </div>

          <div ref={statsRef} className="hero-stats">
            {[
              { number: '6+', label: 'Years Exp.' },
              { number: '10+', label: 'Projects Done' },
              { number: '2', label: 'Companies' },
            ].map(({ number, label }) => (
              <div key={label} className="stat-item">
                <div className="stat-number gradient-text">{number}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Profile Photo */}
        <div className="hero-right">
          <div className="hero-photo-wrap">
            {/* Rotating rings behind photo */}
            <div className="hero-ring hero-ring-1" />
            <div className="hero-ring hero-ring-2" />
            <div className="hero-ring hero-ring-3" />

            {/* Glow blob */}
            <div className="hero-photo-glow" />

            {/* The photo */}
            <div className="hero-photo-frame">
              <img
                src={famousImg}
                alt="Famous O. Osifo"
                className="hero-photo-img"
              />
              {/* Status badge */}
              <div className="hero-photo-badge">
                <span className="badge-dot" />
                Available for work
              </div>
            </div>

            {/* Floating tech chips */}
            <div className="float-chip float-chip-1">⚛️ React.js</div>
            <div className="float-chip float-chip-2">🛢️ Node.js</div>
            <div className="float-chip float-chip-3">🔷 TypeScript</div>
            <div className="float-chip float-chip-4">💚 Vue.js</div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  )
}
