
import "../styles/Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      icon: "🎨",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Redux Toolkit", "Responsive Design"],
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Middleware"],
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: ["MongoDB", "Mongoose", "MySQL"],
    },
    {
      title: "Tools & Technologies",
      icon: "🛠️",
      skills: ["Git", "GitHub", "VS Code", "Postman", "Vite"],
    },
  ];

  return (
    <section className="skills-section section-padding" id="skills">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">MY EXPERTISE</span>
          <h2>Technical <span className="gradient-text">Skills</span></h2>
          <p>Technologies and tools I use to build modern web applications.</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-card-header">
                <span className="skill-icon">{group.icon}</span>
                <h3>{group.title}</h3>
              </div>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-item" key={skill}>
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
