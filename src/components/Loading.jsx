import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Loading({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
      }}
      transition={{
        duration: 0.7,
        ease: "easeInOut",
      }}
    >

      {/* Background Glow */}

      <div className="loading-glow loading-glow-one"></div>
      <div className="loading-glow loading-glow-two"></div>


      <div className="loading-content">

        {/* Logo */}

        <motion.div
          className="loading-logo"
          initial={{
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <img
            src="/logo.png"
            alt="Yash Verma Logo"
          />
        </motion.div>


        {/* Name */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.3,
            duration: 0.7,
          }}
        >
          YASH<span>.</span>
        </motion.h1>


        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
        >
          FRONTEND DEVELOPER
        </motion.p>


        {/* Progress */}

        <div className="loading-progress-container">

          <motion.div
            className="loading-progress"
            style={{
              width: `${progress}%`,
            }}
          ></motion.div>

        </div>


        {/* Percentage */}

        <div className="loading-bottom">

          <span>
            Loading Portfolio
          </span>

          <span>
            {progress}%
          </span>

        </div>

      </div>

    </motion.div>
  );
}

export default Loading;