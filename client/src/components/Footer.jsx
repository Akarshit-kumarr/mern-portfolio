export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">Akarshit Kumar.</div>
          <div className="footer-copy">© {new Date().getFullYear()} Akarshit Kumar. Built with ❤️ using React & Node.js</div>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="https://github.com/Akarshit-kumarr" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="mailto:aakarshitkumar2@gmail.com">Email</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
