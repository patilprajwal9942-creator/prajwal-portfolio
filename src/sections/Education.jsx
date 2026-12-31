
import "../styles/Education.css";

function Education() {
  return (
    <section className="education-section section-padding" id="education">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">MY BACKGROUND</span>
          <h2>Education & <span className="gradient-text">Learning</span></h2>
          <p>My academic background and professional learning journey.</p>
        </div>

        <div className="education-grid">
          <div className="education-card">
            <div className="education-icon">🎓</div>
            <span className="education-label">GRADUATION</span>
            <h3>Bachelor of Technology</h3>
            <h4>Mechanical Engineering</h4>
            <p className="education-institute">
              Jaywant College of Engineering, Karad
            </p>
            <div className="education-meta">
              <span>2021 – 2025</span>
              <span>52.5%</span>
            </div>
          </div>

          <div className="education-card">
            <div className="education-icon">💻</div>
            <span className="education-label">PROFESSIONAL TRAINING</span>
            <h3>MERN Stack Development</h3>
            <h4>AccioJob</h4>
            <p className="education-institute">
              Practical training in full-stack web development, including
              frontend, backend and database technologies.
            </p>
            <div className="education-meta">
              <span>Mar 2026 – Aug 2026</span>
              <span>MERN Stack</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
