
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
    <section className="skills-section" id="skills">

      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">
            WHAT I WORK WITH
          </span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I am learning and
            using in software development.
          </p>
        </div>

        <div className="skills-grid">

          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>

              <div className="skill-card-header">
                <span className="skill-icon">
                  {group.icon}
                </span>

                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
