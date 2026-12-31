
import "../styles/Contact.css";

function Contact() {
  const email = "patilprajwal9942@gmail.com";

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Let's Work <span className="gradient-text">Together</span></h2>
          <p>
            Have an opportunity or want to discuss a project? I'd love to hear
            from you.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <span className="contact-small-title">LET'S CONNECT</span>
            <h3>Let's build something <span>amazing.</span></h3>
            <p>
              I'm actively looking for opportunities as a Fresher MERN Stack
              Developer. Feel free to reach out.
            </p>

            <a href={`mailto:${email}`} className="contact-detail">
              <span className="contact-icon">✉</span>
              <div>
                <small>Email Me</small>
                <strong>{email}</strong>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/prajwal-patil-2aa7b428b/"
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              <span className="contact-icon">in</span>
              <div>
                <small>LinkedIn</small>
                <strong>Connect with me</strong>
              </div>
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              <span className="contact-icon">⌘</span>
              <div>
                <small>GitHub</small>
                <strong>Explore my repositories</strong>
              </div>
            </a>
          </div>

          <div className="contact-message-card">
            <span className="contact-message-icon">✦</span>
            <h3>Have an opportunity for me?</h3>
            <p>
              I'm excited to contribute my skills, learn new technologies and
              grow as a software developer.
            </p>
            <a href={`mailto:${email}?subject=Job%20Opportunity`} className="primary-btn">
              Send Me an Email <span>↗</span>
            </a>
            <span className="contact-response">Usually responds within 24–48 hours</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
