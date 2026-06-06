import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    emoji: '💳',
    gradient: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    title: 'Virtual Card Banking App',
    desc: 'Secure digital payment flow application built with React Native. Enables users to create and manage virtual cards for seamless digital transactions.',
    tags: ['React Native', 'Node.js', 'RESTful API', 'Fintech'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '👥',
    gradient: 'linear-gradient(135deg, #0d1117, #161b22)',
    title: 'HRM System',
    desc: 'Enterprise Human Resource Management platform for Sterling Bank. Handles employee data, payroll, attendance, and performance tracking at scale.',
    tags: ['React.js', 'ASP.NET', 'SQL Server', 'Enterprise'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, #1a0533, #2d1b4e)',
    title: 'E-Commerce Platform',
    desc: 'Full-featured e-commerce website with product management, shopping cart, checkout flow, and payment integration, built with Angular 10.',
    tags: ['Angular 10', 'TypeScript', 'Node.js', 'SQL Server'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '💬',
    gradient: 'linear-gradient(135deg, #001a33, #003366)',
    title: 'Real-Time Chat App',
    desc: 'Real-time messaging application with live chat rooms and direct messaging, powered by ASP.NET, SignalR and Socket.io for instant communication.',
    tags: ['ASP.NET', 'SignalR', 'Socket.io', 'Real-Time'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '🍔',
    gradient: 'linear-gradient(135deg, #1a0a00, #331500)',
    title: 'Food Delivery Mobile App',
    desc: 'Cross-platform mobile application for food ordering and delivery with real-time order tracking, restaurant listings, and payment integration.',
    tags: ['React Native', 'React.js', 'Redux', 'Mobile'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '📍',
    gradient: 'linear-gradient(135deg, #001a1a, #003333)',
    title: 'GPS Tracking App',
    desc: 'Real-time GPS tracking device application built with React Native. Live location monitoring, route history, and geofencing capabilities.',
    tags: ['React Native', 'GPS / Maps', 'Real-Time', 'IoT'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '📅',
    gradient: 'linear-gradient(135deg, #0a001a, #1a0033)',
    title: 'Appointment Booking Platform',
    desc: 'Booking and scheduling platform with admin CMS backend, calendar management, image upload, and automated reminders.',
    tags: ['React.js', 'Node.js', 'REST API', 'CMS'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
  {
    emoji: '📹',
    gradient: 'linear-gradient(135deg, #001a0a, #003319)',
    title: 'Video Chat Application',
    desc: 'Peer-to-peer video communication app built with Node.js and WebRTC. Supports multi-user rooms, screen sharing, and media controls.',
    tags: ['Node.js', 'WebRTC', 'Socket.io', 'Video'],
    github: 'https://github.com/famous10',
    demo: '#',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 80%' }
      })

      gsap.from(gridRef.current.querySelectorAll('.project-card'), {
        y: 50, opacity: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <div className="tag">✦ Projects</div>
          <h2 className="section-title">
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle">
            A selection of real-world projects spanning fintech, enterprise systems, mobile apps, and real-time platforms.
          </p>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {projects.map(({ emoji, gradient, title, desc, tags, github, demo }) => (
            <div key={title} className="project-card">
              <div className="project-img-placeholder" style={{ background: gradient }}>
                <span style={{ fontSize: '4rem', position: 'relative', zIndex: 1 }}>{emoji}</span>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {tags.map(t => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>
                <h3 className="project-title">{title}</h3>
                <p className="project-desc">{desc}</p>
                <div className="project-links">
                  <a href={github} target="_blank" rel="noreferrer" className="project-link">
                    <span>🐙</span> GitHub
                  </a>
                  <a href={demo} className="project-link" onClick={e => e.preventDefault()}>
                    <span>🔗</span> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
