
function Education() {
  return (
    <section className="education-section" id="education">

      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">

          <span className="section-label">
            MY ACADEMIC BACKGROUND
          </span>

          <h2>
            Education & <span>Learning</span>
          </h2>

          <p>
            My academic journey and commitment to
            continuous learning.
          </p>

        </div>

        {/* Education Timeline */}
        <div className="education-timeline">

          <div className="timeline-line"></div>

          <div className="education-item">

            <div className="timeline-dot"></div>

            <div className="education-card">

              <div className="education-icon">
                🎓
              </div>

              <div className="education-info">

                <span className="education-level">
                  HIGHER EDUCATION
                </span>

                <h3>
                  Computer Science
                </h3>

                <h4>
                  [Ambo University]
                </h4>

                <p>
                  Studying computer science with an
                  interest in software development,
                  programming, databases, networking,
                  and modern web technologies.
                </p>

                <div className="education-meta">
                  <span>📚 Undergraduate Studies</span>
                  <span>📍 Ethiopia</span>
                </div>

              </div>

            </div>

          </div>

          <div className="education-item">

            <div className="timeline-dot"></div>

            <div className="education-card">

              <div className="education-icon">
                💻
              </div>

              <div className="education-info">

                <span className="education-level">
                  PROFESSIONAL DEVELOPMENT
                </span>

                <h3>
                  Self-Directed Technical Learning
                </h3>

                <h4>
                  Software Development
                </h4>

                <p>
                  Developing practical skills through
                  programming exercises, web development,
                  database projects, and hands-on
                  software development activities.
                </p>

                <div className="education-meta">
                  <span>🚀 Continuous Learning</span>
                  <span>🌐 Technology</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;
