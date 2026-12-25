import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-container">

        {/* Hero Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="hero-small-text">
            HELLO, I'M
          </p>

          <h1>
            Yash <span>Verma</span>
          </h1>

          <h2>
            Frontend Developer
          </h2>

          <p className="hero-description">
            I create modern, responsive and interactive websites
            using React, JavaScript, HTML and CSS.
          </p>

          <div className="hero-buttons">

            <motion.a
              href="#projects"
              className="hero-btn primary-btn"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>

            <motion.a
              href="#contact"
              className="hero-btn secondary-btn"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>

          </div>

        </motion.div>

        {/* Hero Visual */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="hero-visual">

            {/* Orbit Circles */}
            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>

            {/* Main Circle */}
            <motion.div
              className="hero-circle"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img src="/logo.png" alt="Yash Verma Logo" />
            </motion.div>

            {/* Floating Technologies */}
           {/* Floating Technologies */}

<motion.div
  className="floating-tech tech-html"
  animate={{ y: [0, -10, 0] }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  HTML
</motion.div>

<motion.div
  className="floating-tech tech-react"
  animate={{ y: [0, 10, 0] }}
  transition={{
    duration: 3.5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  React
</motion.div>

<motion.div
  className="floating-tech tech-js"
  animate={{ y: [0, -8, 0] }}
  transition={{
    duration: 2.8,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  JavaScript
</motion.div>

<motion.div
  className="floating-tech tech-bootstrap"
  animate={{ y: [0, 8, 0] }}
  transition={{
    duration: 3.2,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  Bootstrap
</motion.div>

<motion.div
  className="floating-tech tech-wordpress"
  animate={{ y: [0, -7, 0] }}
  transition={{
    duration: 3.8,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  WordPress
</motion.div>

<motion.div
  className="floating-tech tech-php"
  animate={{ y: [0, 9, 0] }}
  transition={{
    duration: 3.3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  PHP
</motion.div>

<motion.div
  className="floating-tech tech-sql"
  animate={{ y: [0, -13, 0] }}
  transition={{
    duration: 3.6,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  SQL
</motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;