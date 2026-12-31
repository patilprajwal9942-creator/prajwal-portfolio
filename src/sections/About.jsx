
import "../styles/About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="section-heading">
        <span className="section-tag">GET TO KNOW ME</span>

        <h2>
          About <span className="gradient-text">Me</span>
        </h2>

        <p>
          A little introduction about my journey and passion.
        </p>
      </div>

      <div className="about-container">

        {/* Left Content */}
        <div className="about-content">

          <h3>
            Turning Ideas Into
            <span className="gradient-text"> Digital Experiences.</span>
          </h3>

          <p>
            Hello! I'm Prajwal Patil, a passionate MERN Stack
            Developer focused on building modern and responsive
            web applications.
          </p>

          <p>
            I completed my B.Tech in Mechanical Engineering
            and developed a strong interest in software
            development. This motivated me to transition into
            the IT industry and explore modern technologies.
          </p>

          <p>
            Through my MERN Stack training at AccioJob,
            I gained practical knowledge of JavaScript,
            React.js, Node.js, Express.js and MongoDB.
            I enjoy solving problems and developing
            applications that provide meaningful user experiences.
          </p>

          <div className="about-details">

            <div className="about-detail-item">
              <span className="detail-icon">⌘</span>
              <div>
                <small>Current Focus</small>
                <strong>Full Stack Development</strong>
              </div>
            </div>

            <div className="about-detail-item">
              <span className="detail-icon">⌘</span>
              <div>
                <small>Education</small>
                <strong>B.Tech Mechanical Engineering</strong>
              </div>
            </div>

          </div>

          <a
            href="mailto:patilprajwal9942@gmail.com"
            className="primary-btn about-contact-btn"
          >
            Let's Connect ↗
          </a>

        </div>

        {/* Right Highlight Cards */}
        <div className="about-highlights">

          <div className="highlight-card">
            <span className="highlight-number">MERN</span>
            <h4>Stack Development</h4>
            <p>
              Building full-stack web applications using
              modern JavaScript technologies.
            </p>
          </div>

          <div className="highlight-card">
            <span className="highlight-number">100+</span>
            <h4>DSA Problems</h4>
            <p>
              Practicing data structures and algorithms
              to improve problem-solving skills.
            </p>
          </div>

          <div className="highlight-card">
            <span className="highlight-number">3+</span>
            <h4>Projects</h4>
            <p>
              Building practical applications to strengthen
              frontend and backend development skills.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
