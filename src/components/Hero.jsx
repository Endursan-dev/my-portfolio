
function Hero() {
  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-heading"
    >
      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="status-dot" aria-hidden="true"></span>
            COMPUTER SCIENCE STUDENT
          </div>

          <p className="hero-greeting">
            Hello, my name is
          </p>

          <h1 id="hero-heading">
            Endursan
            <br />
            <span>Feyisa.</span>
          </h1>

          <h2>
            Computer Science Student &amp; Aspiring Software Developer
          </h2>

          <p className="hero-description">
            I am a Computer Science student interested in software
            development, web technologies, and building practical
            applications that solve real-world problems.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="btn-primary"
              aria-label="Explore my software development projects"
            >
              Explore My Work <span aria-hidden="true">↗</span>
            </a>

            <a
              href="#contact"
              className="btn-secondary"
              aria-label="Go to the contact section"
            >
              Let's Connect
            </a>

          </div>

          <div className="hero-note">
            <span>Based in Ethiopia</span>
            <span className="note-divider" aria-hidden="true">•</span>
            <span>Interested in Software Development</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="image-decoration" aria-hidden="true"></div>

          <div className="hero-image">
            <img
              src="/profile.webp"
              alt="Portrait of Endursan Feyisa"
              width="500"
              height="500"
              fetchPriority="high"
            />
          </div>

          <div className="image-caption">
            <span className="caption-line" aria-hidden="true"></span>
            <div>
              <strong>Endursan Feyisa</strong>
              <p>Computer Science Student</p>
            </div>
          </div>

        </div>

      </div>

      <div className="hero-bottom">
        <span>WELCOME TO MY PORTFOLIO</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
}

export default Hero;
