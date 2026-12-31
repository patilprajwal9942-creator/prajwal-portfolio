
import "../styles/Experience.css";

function Experience() {
  const responsibilities = [
    "Completed structured MERN Stack Development training through AccioJob.",
    "Built hands-on applications using React.js, Node.js, Express.js and MongoDB.",
    "Practiced REST API development, authentication and database integration.",
    "Strengthened JavaScript fundamentals and problem-solving skills through coding practice.",
  ];

  return (
    <section className="experience-section section-padding" id="experience">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">MY JOURNEY</span>
          <h2>Training & <span className="gradient-text">Experience</span></h2>
          <p>My learning journey and practical development experience.</p>
        </div>

        <div className="experience-wrapper">
          <div className="experience-timeline">
            <div className="timeline-dot"></div>
            <div className="experience-card">
              <div className="experience-top">
                <div>
                  <span className="experience-type">TRAINING PROGRAM</span>
                  <h3>MERN Stack Developer Trainee</h3>
                  <h4>AccioJob</h4>
                </div>
                <span className="experience-date">Mar 2026 – Aug 2026</span>
              </div>

              <p className="experience-description">
                Completed practical training focused on full-stack web
                development using the MERN technology stack.
              </p>

              <ul className="experience-list">
                {responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <div className="experience-tech">
                {["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"].map(
                  (tech) => (
                    <span key={tech}>{tech}</span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
