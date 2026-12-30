
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-container">

        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-logo"
              aria-label="Endursan Feyisa - Back to Home"
            >
              EF<span>.</span>
            </a>

            <h3>Endursan Feyisa</h3>

            <p>
              Computer Science Student |
              Aspiring Software Developer
            </p>
          </div>

          {/* Quick Links */}
          <nav className="footer-links" aria-label="Footer navigation">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          {/* Social Links */}
          <div className="footer-social">
            <h3>Connect With Me</h3>

            <a
              href="https://github.com/Endursan-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              GitHub ↗
            </a>

            <a href="#contact">
              Contact Me ↗
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {currentYear} Endursan Feyisa.
            All Rights Reserved.
          </p>

          <a href="#home">
            Back to Top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
