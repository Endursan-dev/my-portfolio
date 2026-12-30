
const projects = [
  {
    number: '01',
    title: 'Campus Attendance Management System',
    category: 'Full-Stack Web Application',
    description:
      'A web application for managing student attendance, lecturer activities, courses, and attendance reports.',
    technologies: ['React', 'Django', 'DRF', 'PostgreSQL'],
    status: 'Developed Project'
  },
  {
    number: '02',
    title: 'Payment Verification and Fraud Detection',
    category: 'Final Year Project',
    description:
      'A proposed system for verifying digital payment submissions and helping identify suspicious transactions.',
    technologies: ['Python', 'React', 'Database'],
    status: 'Academic Project'
  },
  {
    number: '03',
    title: 'Bank Appointment and Queue System',
    category: 'Web Application',
    description:
      'A proposed digital queue system that helps bank customers obtain service numbers and manage waiting queues.',
    technologies: ['React', 'Python', 'Database'],
    status: 'Academic Project'
  },
  {
    number: '04',
    title: 'Waliso Delivery Management System',
    category: 'Web Application',
    description:
      'A proposed delivery platform for managing customer orders, payment procedures, deliveries, and complaints.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Database'],
    status: 'Academic Project'
  }
];

function Projects() {
  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">
            MY DEVELOPMENT WORK
          </span>

          <h2 id="projects-heading">
            Featured <span>Projects</span>
          </h2>

          <p>
            Explore my software development work and
            academic projects.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
              aria-labelledby={`project-title-${project.number}`}
            >

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3 id={`project-title-${project.number}`}>
                  {project.title}
                </h3>

                <p>{project.description}</p>

                <div
                  className="project-technologies"
                  aria-label={`Technologies used or planned for ${project.title}`}
                >
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

              </div>

              <div className="project-footer">
                <span>PROJECT {project.number}</span>
                <span className="project-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
