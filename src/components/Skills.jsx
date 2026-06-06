import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SkillsScene from './SkillsScene'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  // Frontend
  { icon: '⚛️', name: 'React.js', level: 95, color: '#61dafb' },
  { icon: '💚', name: 'Vue.js', level: 90, color: '#42b883' },
  { icon: '🔺', name: 'Angular', level: 88, color: '#dd0031' },
  { icon: '▲', name: 'Next.js', level: 88, color: '#fff' },
  { icon: '📱', name: 'React Native', level: 85, color: '#61dafb' },
  { icon: '🟨', name: 'JavaScript', level: 95, color: '#f7df1e' },
  { icon: '🔷', name: 'TypeScript', level: 88, color: '#3178c6' },
  { icon: '🌐', name: 'HTML5 / CSS3', level: 95, color: '#e34f26' },
  // Backend
  { icon: '🛢️', name: 'Node.js', level: 87, color: '#68a063' },
  { icon: '🔵', name: 'C# / ASP.NET', level: 82, color: '#512bd4' },
  { icon: '🚂', name: 'Express.js', level: 88, color: '#fff' },
  { icon: '⚡', name: 'Socket.io', level: 83, color: '#010101' },
  // Database & Tools
  { icon: '🗄️', name: 'MS SQL Server', level: 80, color: '#cc2927' },
  { icon: '🔀', name: 'Redux', level: 88, color: '#764abc' },
  { icon: '🐙', name: 'Git & GitHub', level: 92, color: '#f05032' },
  { icon: '🅱️', name: 'Bootstrap', level: 90, color: '#7952b3' },
]

export default function Skills() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)
  const headerRef = useRef(null)
  const sceneRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 80%' }
      })

      gsap.from(sceneRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: sceneRef.current, start: 'top 80%' }
      })

      // Animate skill cards
      const cards = gridRef.current.querySelectorAll('.skill-card')
      cards.forEach(card => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 88%',
          onEnter: () => {
            card.classList.add('visible')
            gsap.from(card, {
              y: 30,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out'
            })
          }
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <div className="tag">✦ Skills</div>
          <h2 className="section-title">
            Technologies I{' '}
            <span className="gradient-text">Master</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit for building modern, scalable, and visually stunning web experiences.
          </p>
        </div>

        {/* 3D Visualization */}
        <div className="skills-3d" ref={sceneRef}>
          <SkillsScene />
        </div>

        {/* Skills Grid */}
        <div className="skills-grid" ref={gridRef}>
          {skills.map(({ icon, name, level, color }) => (
            <div key={name} className="skill-card">
              <span className="skill-icon">{icon}</span>
              <div className="skill-name">{name}</div>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--text-dim)',
                marginBottom: 8,
                textAlign: 'right'
              }}>
                {level}%
              </div>
              <div className="skill-bar-bg">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${level}%`, background: `linear-gradient(90deg, ${color}, var(--secondary))` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
