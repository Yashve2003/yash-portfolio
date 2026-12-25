import React from "react";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Dandelion",
      category: "Fashion / E-Commerce",
      image: "/projects/dandelion.png",
      description:
        "A modern clothing website with product collections, responsive design and interactive UI.",
      technologies: ["React", "JavaScript", "CSS", "Bootstrap"],
      live: "https://dandelionbyamrit.com/home.html",
      github: "#",
    },
    {
      title: "Hawk QA Software",
      category: "Business Website",
      image: "/projects/hawkqa.png",
      description:
        "A professional software testing company website with services, training pages and responsive layouts.",
      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      live: "https://hawkqa.com/",
      github: "#",
    },
    {
      title: "Synchrony",
      category: "Healthcare Website",
      image: "/projects/synchrony.jpg",
      description:
        "A modern healthcare website with services, team sections, testimonials and animated content.",
      technologies: ["React", "JavaScript", "CSS", "AOS"],
      live: "#",
      github: "#",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="section-heading">
          <p>MY WORK</p>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p className="section-description">
            A selection of websites and applications I've built
            using modern web technologies.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

                <div className="project-overlay">
                  <a href={project.live}>
                    Live Demo
                  </a>
                </div>

              </div>

              <div className="project-content">

                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">

                  <a
                    href={project.live}
                    className="project-live"
                  >
                    Live Demo →
                  </a>

                  <a
                    href={project.github}
                    className="project-github"
                  >
                    GitHub
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;