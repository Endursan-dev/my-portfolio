
function About() {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">GET TO KNOW ME</span>

          <h2 id="about-heading">
            About <span>Me</span>
          </h2>

          <p>
            Learn about my background, interests, and journey
            in Computer Science.
          </p>
        </div>

        <div className="about-content">

          <div className="about-text">

            <h3>
              Hello! I'm <span>Endursan Feyisa</span>
            </h3>

           <p>
  I am a Computer Science student at Ambo University
  with an interest in software development.
</p>

<p>
  I build web applications using React, Python,
  Django, and PostgreSQL. I enjoy learning new
  technologies and solving programming problems.
</p>

<p>
  My goal is to gain practical experience, improve
  my skills, and build software that helps people.
</p>
            <a
              href="#contact"
              className="about-button"
              aria-label="Go to the contact section to get in touch"
            >
              Let's Work Together <span aria-hidden="true">↗</span>
            </a>

          </div>

          <div className="about-details">

            <div className="about-card">
              <span className="about-icon" aria-hidden="true">🎓</span>

              <div>
                <h4>Education</h4>
                <p>Computer Science</p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-icon" aria-hidden="true">💻</span>

              <div>
                <h4>Professional Interest</h4>
                <p>Software Development</p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-icon" aria-hidden="true">🌐</span>

              <div>
                <h4>Area of Interest</h4>
                <p>Web Development</p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-icon" aria-hidden="true">📍</span>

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
