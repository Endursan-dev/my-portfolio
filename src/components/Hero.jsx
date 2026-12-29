
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="status-dot"></span>
            COMPUTER SCIENCE STUDENT
          </div>

          <p className="hero-greeting">
            Hello, my name is
          </p>

          <h1>
            Endursan
            <br />
            <span>Feyisa.</span>
          </h1>

          <h2>
            Aspiring Software Developer
          </h2>

          <p className="hero-description">
            I am a Computer Science student passionate
            about software development, web technologies,
            and creating practical solutions to real-world
            problems.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="btn-secondary">
              Let's Connect
            </a>

          </div>

          <div className="hero-note">
            <span>Based in Ethiopia</span>
            <span className="note-divider">•</span>
            <span>Interested in Software Development</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="image-decoration"></div>

          <div className="hero-image">
            <img
              src="/profile.webp"
              alt="Portrait of Endursan Feyisa"
            />
          </div>

          <div className="image-caption">
            <span className="caption-line"></span>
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
