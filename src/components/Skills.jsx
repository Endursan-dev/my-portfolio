
const skillGroups = [
  {
    title: 'Frontend Development',
    icon: '🎨',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap']
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    skills: ['Python', 'Django', 'Django REST Framework']
  },
  {
    title: 'Database Management',
    icon: '🗄️',
    skills: ['PostgreSQL', 'MySQL', 'Database Design']
  },
  {
    title: 'Development Tools',
    icon: '🛠️',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vite']
  }
];

function Skills() {
  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">
            WHAT I WORK WITH
          </span>

          <h2 id="skills-heading">
            Technical <span>Skills</span>
          </h2>

          <p>
            Programming languages, technologies, and tools
            I am learning and using in software development.
          </p>
        </div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (
            <article
              className="skill-card"
              key={group.title}
              aria-labelledby={`skill-group-${index}`}
            >

              <div className="skill-card-header">

                <span className="skill-icon" aria-hidden="true">
                  {group.icon}
                </span>

                <h3 id={`skill-group-${index}`}>
                  {group.title}
                </h3>

              </div>

              <div className="skill-tags" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;