
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          Prajwal<span>.</span>
        </a>

        <p className="footer-text">
          Designed & Built by <span>Prajwal Patil</span>
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/prajwal-patil-2aa7b428b/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:patilprajwal9942@gmail.com">Email</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Prajwal Patil. All rights reserved.</p>
        <a href="#home">Back to Top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
