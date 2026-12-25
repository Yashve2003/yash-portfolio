import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

function Skills() {
  const skills = [
    {
      name: "HTML5",
      level: "Advanced",
      icon: <FaHtml5 />,
    },
    {
      name: "CSS3",
      level: "Advanced",
      icon: <FaCss3Alt />,
    },
    {
      name: "JavaScript",
      level: "Intermediate",
      icon: <FaJs />,
    },
    {
      name: "React.js",
      level: "Intermediate",
      icon: <FaReact />,
    },
    {
      name: "Bootstrap",
      level: "Advanced",
      icon: <FaBootstrap />,
    },
    {
      name: "Git & GitHub",
      level: "Intermediate",
      icon: <FaGithub />,
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="section-heading">
          <p>MY SKILLS</p>

          <h2>
            Technologies I <span>Work With</span>
          </h2>

          <p className="section-description">
            I use modern web technologies to build responsive,
            interactive and user-friendly websites.
          </p>
        </div>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

              <p>{skill.level}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;