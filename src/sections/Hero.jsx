
import "../styles/Hero.css";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-availability">
            <span className="availability-dot"></span>
            Available for Opportunities
          </div>

          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1 className="hero-name">
            Prajwal <span>Patil</span>
          </h1>

          <h2 className="hero-role">
            MERN Stack <span>Developer</span>
          </h2>

          <p className="hero-description">
            I build modern, responsive and scalable web
            applications using React, Node.js, Express
            and MongoDB. Passionate about creating
            meaningful digital experiences.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View My Projects <span>↗</span>
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

          </div>

          {/* Social Links */}
          <div className="hero-socials">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/prajwal-patil-2aa7b428b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:patilprajwal9942@gmail.com">
              Email ↗
            </a>

          </div>

        </div>

        {/* Right Image */}
        <div className="hero-visual">

          <div className="hero-image-glow"></div>

          <div className="hero-image-wrapper">

            <img
              src={heroImage}
              alt="Prajwal Patil - MERN Stack Developer"
              className="hero-image"
            />

          </div>

          <div className="floating-card floating-card-top">
            <span>⚡</span>
            <div>
              <strong>MERN Stack</strong>
              <small>Full Stack Development</small>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span>💻</span>
            <div>
              <strong>100+ Problems</strong>
              <small>DSA Practice</small>
            </div>
          </div>

        </div>

      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line"></span>
      </div>

    </section>
  );
}

export default Hero;
