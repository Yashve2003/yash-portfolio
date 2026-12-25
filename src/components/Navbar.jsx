import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  /* =========================================
     NAVIGATION FUNCTION
  ========================================= */

  const handleNavigation = (id) => {
    // Close mobile menu
    setMenuOpen(false);

    // Wait for menu to close
    setTimeout(() => {
      const section = document.getElementById(id);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };


  /* =========================================
     SCROLL DETECTION
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      const scrollPosition = window.scrollY + 150;

      sections.forEach((section) => {
        if (
          scrollPosition >= section.offsetTop &&
          scrollPosition <
            section.offsetTop + section.offsetHeight
        ) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  /* =========================================
     CLOSE MENU WHEN CLICKING OUTSIDE
  ========================================= */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  return (
    <motion.nav
      className={`navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
      initial={{
        y: -100,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
    >

      {/* Animated Glow Line */}

      <div className="navbar-glow-line"></div>


      <div className="navbar-container">

        {/* =================================
            LOGO
        ================================= */}

        <motion.a
          href="#home"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation("home");
          }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          YASH<span>.</span>
        </motion.a>


        {/* =================================
            DESKTOP NAVIGATION
        ================================= */}

        <ul className="navbar-links">

          {navItems.map((item) => (
            <li key={item.id}>

              <a
                href={`#${item.id}`}
                className={
                  activeSection === item.id
                    ? "active"
                    : ""
                }
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation(item.id);
                }}
              >

                {item.name}

                {activeSection === item.id && (
                  <motion.span
                    className="nav-active-line"
                    layoutId="activeNav"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}

              </a>

            </li>
          ))}

        </ul>


        {/* =================================
            LET'S TALK BUTTON
        ================================= */}

        <motion.a
          href="#contact"
          className="navbar-button"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation("contact");
          }}
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >

          <span>Let's Talk</span>

          <span className="button-arrow">
            ↗
          </span>

        </motion.a>


        {/* =================================
            MOBILE MENU BUTTON
        ================================= */}

        <motion.button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{
            scale: 0.9,
          }}
          aria-label="Toggle navigation"
        >

          <span
            className={
              menuOpen
                ? "bar rotate-one"
                : "bar"
            }
          ></span>

          <span
            className={
              menuOpen
                ? "bar hide-bar"
                : "bar"
            }
          ></span>

          <span
            className={
              menuOpen
                ? "bar rotate-two"
                : "bar"
            }
          ></span>

        </motion.button>

      </div>


      {/* =================================
          MOBILE NAVIGATION
      ================================= */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            className="mobile-menu"

            initial={{
              opacity: 0,
              height: 0,
            }}

            animate={{
              opacity: 1,
              height: "auto",
            }}

            exit={{
              opacity: 0,
              height: 0,
            }}

            transition={{
              duration: 0.35,
            }}
          >

            {navItems.map((item, index) => (

              <motion.a
                key={item.id}

                href={`#${item.id}`}

                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation(item.id);
                }}

                initial={{
                  opacity: 0,
                  x: -20,
                }}

                animate={{
                  opacity: 1,
                  x: 0,
                }}

                transition={{
                  delay: index * 0.07,
                }}
              >

                <span>
                  {item.name}
                </span>


                {activeSection === item.id && (
                  <span className="mobile-active-dot"></span>
                )}

              </motion.a>

            ))}


            {/* Mobile Contact Button */}

            <motion.a
              href="#contact"

              className="mobile-contact-button"

              onClick={(e) => {
                e.preventDefault();
                handleNavigation("contact");
              }}

              whileTap={{
                scale: 0.96,
              }}
            >
              Let's Work Together ↗
            </motion.a>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.nav>
  );
}

export default Navbar;