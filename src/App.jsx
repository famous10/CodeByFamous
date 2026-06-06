import { useState, useEffect, useRef } from 'react'
import './App.css'

import Loader    from './components/Loader'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import About     from './components/About'
import Skills    from './components/Skills'
import Projects  from './components/Projects'
import Experience from './components/Experience'
import Contact   from './components/Contact'
import Footer    from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const cursorRef = useRef(null)

  // Custom cursor glow that follows mouse
  useEffect(() => {
    const move = e => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top  = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Cursor glow */}
      <div ref={cursorRef} className="cursor-glow" />

      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </>
  )
}
