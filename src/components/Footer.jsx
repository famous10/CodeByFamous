export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <a href="#home" className="footer-logo" onClick={e => {
            e.preventDefault()
            document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            Famous<span className="gradient-text">Osifo</span>
          </a>

          <p className="footer-text">
            © {year} Famous O. Osifo · Built with React, Three.js & GSAP
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/famous10"
              className="social-icon"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              🐙
            </a>
            <a
              href="https://www.linkedin.com/in/osifo-osayame-8b6745295/"
              className="social-icon"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              💼
            </a>
            <a
              href="mailto:famous0814@gmail.com"
              className="social-icon"
              aria-label="Email"
              title="Email"
            >
              📧
            </a>
            <a
              href="https://wa.me/2348141911858"
              className="social-icon"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              📱
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
