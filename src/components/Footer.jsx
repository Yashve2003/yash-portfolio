import React from "react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home">
            YASH<span>.</span>
          </a>

          <p>
            Frontend Developer creating modern,
            responsive and interactive websites.
          </p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <a href="#" aria-label="GitHub">GitHub</a>
          <a href="#" aria-label="LinkedIn">LinkedIn</a>
          <a href="#" aria-label="Instagram">Instagram</a>
        </div>

      </div>
  <hr className="glow-line" />
      <div className="footer-bottom">
          
        <p>
          © {new Date().getFullYear()} Yash Verma. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;