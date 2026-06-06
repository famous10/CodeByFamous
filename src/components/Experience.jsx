import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    date: 'Feb 2022 – Apr 2026',
    role: 'Frontend Developer',
    company: 'Sterling Bank / Uridium Technologies',
    location: 'Lagos, Nigeria',
    color: '#6c63ff',
    points: [
      'Developed responsive, cross-browser web applications for Sterling Bank\'s digital banking platforms, serving thousands of active users.',
      'Built and continuously improved customer-facing interfaces using React.js, Vue.js, and Angular, with a focus on performance and accessibility.',
      'Integrated RESTful APIs and third-party services, improving the functionality and reach of digital banking products.',
      'Contributed to enterprise applications including HRM, CRM, and DLS systems with cross-functional teams.',
      'Led code reviews, mentored junior developers, and drove improvements in code quality and team velocity.',
      'Conducted A/B testing and analysed user feedback to iterate on frontend design and usability.',
    ],
  },
  {
    date: 'Mar 2020 – Feb 2022',
    role: 'Full Stack Developer',
    company: 'Codebase Technologies Limited',
    location: 'Nigeria',
    color: '#00d4ff',
    points: [
      'Built a virtual card banking application using React Native, enabling secure digital payment flows.',
      'Designed and developed an e-commerce platform with Angular 10, including checkout, product management, and payment integration.',
      'Developed a real-time chat application using ASP.NET, SignalR, and Socket.io; built a video chat app using Node.js.',
      'Created a food delivery mobile app and a GPS tracking device application using React Native and React.js.',
      'Implemented image upload/retrieval features, appointment booking platforms, and an admin CMS backend.',
      'Gained deep hands-on expertise with Microsoft SQL Server, RESTful API integration (Redux, Context API), and responsive design.',
    ],
  },
]

const education = [
  {
    date: '2017 – 2021',
    role: 'B.Eng. Production Engineering',
    company: 'University of Benin',
    location: 'Edo State, Nigeria',
    color: '#ff6584',
  },
  {
    date: '2020',
    role: 'Diploma – Full Stack Development',
    company: 'Codebase Technologies Limited',
    location: 'Nigeria',
    color: '#fbbf24',
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 80%' }
      })

      gsap.from(timelineRef.current.querySelectorAll('.timeline-item'), {
        x: -40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: timelineRef.current, start: 'top 75%' }
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <div className="tag">✦ Experience</div>
          <h2 className="section-title">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle">
            6+ years building enterprise-grade applications across fintech, mobile, and full-stack domains.
          </p>
        </div>

        {/* Work Experience */}
        <h3 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 32, fontWeight: 600 }}>
          💼 Work Experience
        </h3>
        <div className="experience-timeline" ref={timelineRef}>
          <div className="timeline-line" />
          {experiences.map(({ date, role, company, location, color, points }) => (
            <div key={role} className="timeline-item">
              <div className="timeline-dot" style={{ background: color, boxShadow: `0 0 16px ${color}66` }} />
              <div className="timeline-content">
                <div className="timeline-date">{date}</div>
                <div className="timeline-role">{role}</div>
                <div className="timeline-company">
                  🏢 {company} &nbsp;·&nbsp; 📍 {location}
                </div>
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {points.map((pt, i) => (
                    <li key={i} className="timeline-desc" style={{ marginBottom: 6 }}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <h3 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '56px 0 32px', fontWeight: 600 }}>
          🎓 Education
        </h3>
        <div className="experience-timeline">
          <div className="timeline-line" style={{ background: 'linear-gradient(180deg, #ff6584, #fbbf24, transparent)' }} />
          {education.map(({ date, role, company, location, color }) => (
            <div key={role} className="timeline-item">
              <div className="timeline-dot" style={{ background: color, boxShadow: `0 0 16px ${color}66` }} />
              <div className="timeline-content">
                <div className="timeline-date" style={{ color }}>{date}</div>
                <div className="timeline-role">{role}</div>
                <div className="timeline-company">🏫 {company} &nbsp;·&nbsp; 📍 {location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
