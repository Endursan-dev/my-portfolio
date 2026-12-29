function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-container">

        <div className="footer-content">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              EF<span>.</span>
            </a>

            <h3>Endursan Feyisa</h3>

            <p>
              Computer Science Student |
              Aspiring Software Developer
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h3>Connect With Me</h3>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="#contact">
              Contact Me ↗
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Endursan Feyisa.
            All Rights Reserved.
          </p>

          <a href="#home">Back to Top ↑</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;