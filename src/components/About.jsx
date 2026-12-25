import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

    <div className="about-image">
  <div className="about-box">
    <img src="/profile.jpeg" alt="Yash Verma" />
  </div>
</div>

        <div className="about-content">
          <p className="section-small-title">ABOUT ME</p>

          <h2>
            I Build <span>Modern Websites</span>
          </h2>

          <p>
            I'm Yash Verma, a frontend developer who enjoys creating
            modern, responsive and user-friendly websites.
          </p>

          <p>
            I work with React, JavaScript, HTML, CSS and Bootstrap.
            I focus on creating clean interfaces, smooth interactions
            and responsive experiences across different devices.
          </p>

          <div className="about-info">
            <div>
              <strong>Experience</strong>
              <span>Web Development</span>
            </div>

            <div>
              <strong>Speciality</strong>
              <span>Frontend Development</span>
            </div>
          </div>

          <a href="#contact" className="about-btn">
            Let's Work Together
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;