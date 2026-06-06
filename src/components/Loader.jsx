import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
          onComplete,
        })
      }
    })

    tl.to({}, { duration: 1.8 }) // wait for bar animation
  }, [onComplete])

  return (
    <div ref={loaderRef} className="loader-screen">
      <div className="loader-logo">
        Famous<span className="gradient-text">.</span>
      </div>
      <div className="loader-bar-bg">
        <div className="loader-bar-fill" />
      </div>
      <div className="loader-text">Loading portfolio...</div>
    </div>
  )
}
