
function Education() {
  return (
    <section
      className="education-section"
      id="education"
      aria-labelledby="education-heading"
    >
      <div className="section-container">

        <div className="section-heading">

          <span className="section-label">
            MY ACADEMIC BACKGROUND
          </span>

          <h2 id="education-heading">
            Education &amp; <span>Learning</span>
          </h2>

          <p>
            My academic journey and commitment to
            continuous learning.
          </p>

        </div>

        <div className="education-timeline">

          <div className="timeline-line" aria-hidden="true"></div>

          <div className="education-item">

            <div className="timeline-dot" aria-hidden="true"></div>

            <article className="education-card">

              <div className="education-icon" aria-hidden="true">
                🎓
              </div>

              <div className="education-info">

                <span className="education-level">
                  HIGHER EDUCATION
                </span>

                <h3>Computer Science</h3>

                <h4>Ambo University</h4>

                <p>
                  Studying Computer Science with an interest
                  in software development, programming,
                  databases, networking, and web technologies.
                </p>

                <div className="education-meta">
                  <span>
                    <span aria-hidden="true">📚 </span>
                    Undergraduate Studies
                  </span>

                  <span>
                    <span aria-hidden="true">📍 </span>
                    Ethiopia
                  </span>
                </div>

              </div>

            </article>

          </div>

          <div className="education-item">

            <div className="timeline-dot" aria-hidden="true"></div>

            <article className="education-card">

              <div className="education-icon" aria-hidden="true">
                💻
              </div>

              <div className="education-info">

                <span className="education-level">
                  PROFESSIONAL DEVELOPMENT
                </span>

                <h3>Self-Directed Technical Learning</h3>

                <h4>Software Development</h4>

                <p>
                  Building practical skills through programming
                  exercises, web development, database projects,
                  and hands-on software development activities.
                </p>

                <div className="education-meta">
                  <span>
                    <span aria-hidden="true">🚀 </span>
                    Continuous Learning
                  </span>

                  <span>
                    <span aria-hidden="true">🌐 </span>
                    Technology
                  </span>
                </div>

              </div>

            </article>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;
