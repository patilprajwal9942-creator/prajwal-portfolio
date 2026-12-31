
import { useState } from "react";
import "../styles/Projects.css";

import newsHome from "../assets/projects/newssphere/NewsSphere.png";
import newsArticle from "../assets/projects/newssphere/artical.png";
import newsAuthor from "../assets/projects/newssphere/Auther.png";

import urbanHome from "../assets/projects/urbanglow/home.png";
import urbanCustomer from "../assets/projects/urbanglow/custmer.png";
import urbanAdmin from "../assets/projects/urbanglow/admin_dashboard.png";
import urbanOwner from "../assets/projects/urbanglow/salon_owner.png";
import urbanOwnerDetails from "../assets/projects/urbanglow/salon_owner1.png";


const projects = [
  {
    number: "01",
    name: "UrbanGlow",
    category: "Salon Booking Platform",
    description:
      "A full-stack salon booking platform where customers can explore salons, book appointments and manage bookings. Salon owners and admins have dedicated dashboards to manage operations.",
    features: [
      "Role-based authentication",
      "Salon and service management",
      "Appointment booking",
      "Owner and admin dashboards",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    images: [urbanHome, urbanCustomer, urbanAdmin, urbanOwner, urbanOwnerDetails],
    github: "https://github.com/",
    live: "",
  },
  {
    number: "02",
    name: "NewsSphere",
    category: "News & Blog Platform",
    description:
      "A news and blogging platform where users can explore articles across different categories. Authors can create and manage articles with an interactive reading experience.",
    features: [
      "User authentication",
      "Article and category management",
      "Author functionality",
      "Comments and bookmarks",
    ],
    tech: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB"],
    images: [newsHome, newsArticle, newsAuthor],
    github: "https://github.com/",
    live: "",
  },
];

function ProjectCard({ project }) {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % project.images.length);
  };

  const previousImage = () => {
    setActiveImage(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  return (
    <article className="project-card">
      <div className="project-gallery">
        {project.images.length > 0 ? (
          <>
            <img
              src={project.images[activeImage]}
              alt={`${project.name} screenshot ${activeImage + 1}`}
              className="project-image"
            />

            <div className="gallery-overlay">
              <span className="gallery-counter">
                {activeImage + 1} / {project.images.length}
              </span>

              <div className="gallery-controls">
                <button onClick={previousImage} aria-label="Previous screenshot">
                  ←
                </button>
                <button onClick={nextImage} aria-label="Next screenshot">
                  →
                </button>
              </div>
            </div>

            <div className="gallery-dots">
              {project.images.map((_, index) => (
                <button
                  key={index}
                  className={activeImage === index ? "active" : ""}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show screenshot ${index + 1}`}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="project-placeholder">
            <span>💼</span>
            <p>Job Tracker</p>
            <small>Project preview coming soon</small>
          </div>
        )}
      </div>

      <div className="project-content">
        <div className="project-heading">
          <span className="project-number">{project.number}</span>
          <span className="project-category">{project.category}</span>
        </div>

        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>

        <h4 className="project-feature-title">Key Features</h4>
        <ul className="project-features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className="project-tech">
          {project.tech.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="projects-section section-padding" id="projects">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">MY WORK</span>
          <h2>Featured <span className="gradient-text">Projects</span></h2>
          <p>Real-world applications built through learning and practical development.</p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
