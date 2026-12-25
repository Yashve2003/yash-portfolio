import React from "react";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Forge Fitness",
      category: "Fitness / Gym Website",
      image: "/projects/forge-fitness.png",
      description:
        "A modern gym website featuring fitness programs, membership plans, trainer information, BMI calculator and a responsive design.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      live: "https://forge-fitness-zeta-seven.vercel.app",
      github: "https://github.com/Yashve2003/forge-fitness",
    },
    {
      title: "Hawk QA Software",
      category: "Business Website",
      image: "/projects/hawkqa.png",
      description:
        "A professional software testing company website with services, training pages and responsive layouts.",
      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "Responsive Design"],
      live: "https://hawkqa.com/",
      github: "#",
    },
    {
      title: "MyStore",
      category: "Full-Stack / E-Commerce",
      image: "/projects/my store.png",
      description:
        "A full-stack e-commerce platform featuring user authentication, product management, shopping cart, wishlist, order management, reviews, coupons and an admin dashboard.",
      technologies: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "JWT", "Responsive Design"],
      live: "https://my-fullstack-frontend-yy26.onrender.com",
      github: "https://github.com/Yashve2003/my-fullstack-website",
    },
    {
      title: "NOIR.",
      category: "Restaurant Website",
      image: "/projects/noir.png",
      description:
        "A modern restaurant website featuring elegant dining experiences, menu highlights, table reservations and a premium responsive design.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      live: "https://noir-restaurant-website-pi.vercel.app/",
      github: "https://github.com/Yashve2003/noir-restaurant-website"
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