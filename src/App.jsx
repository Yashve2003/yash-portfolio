import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Loading from "./components/Loading";
import Footer from "./components/Footer";

function App() {

  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <Loading
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />

          <Hero />

          <hr className="glow-line" />

          <About />

          <hr className="glow-line" />

          <Skills />

          <hr className="glow-line" />

          <Projects />

          <hr className="glow-line" />

          <Contact />
        
        
          <Footer />
        </>
      )}
    </>
  );
}

export default App;