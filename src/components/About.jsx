
function About() {
  return (
    <section className="about-section" id="about">

      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-label">GET TO KNOW ME</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            Discover my background, interests, and journey
            in Computer Science.
          </p>
        </div>

        {/* About Content */}
        <div className="about-content">

          <div className="about-text">

            <h3>
              Hello! I'm <span>Endursan Feyisa</span>
            </h3>

            <p>
              I am a Computer Science student with a strong
              interest in software development and modern
              web technologies.
            </p>

            <p>
              I enjoy learning programming, developing
              applications, solving technical problems,
              and exploring new technologies that can
              make everyday activities easier.
            </p>

            <p>
              My goal is to continuously improve my
              technical knowledge, gain practical
              experience, and grow into a professional
              software developer.
            </p>

            <a href="#contact" className="about-button">
              Let's Work Together <span>↗</span>
            </a>

          </div>

          {/* Personal Information */}
          <div className="about-details">

            <div className="about-card">
              <span className="about-icon">🎓</span>

              <div>
                <h4>Education</h4>
                <p>Computer Science</p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-icon">💻</span>

              <div>
                <h4>Professional Interest</h4>
                <p>Software Development</p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-icon">🌐</span>

              <div>
                <h4>Area of Interest</h4>
                <p>Web Development</p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-icon">📍</span>

              <div>
                <h4>Location</h4>
                <p>Ethiopia</p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
