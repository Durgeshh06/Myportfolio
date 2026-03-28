import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  const titles = [
    "I build modern web experiences.",
    " develop scalable solutions.",
    " design elegant applications.",
    " turn ideas into reality."
  ];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content-wrapper">
          <motion.div
            className="hero-text-content"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="hero-greeting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi there, I am
            </motion.p>
            <motion.h1
              className="hero-name"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Durgesh Choudhary.
            </motion.h1>
            <div style={{ height: 'auto', minHeight: '4.5rem', marginBottom: '1.5rem', position: 'relative' }}>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={titleIndex}
                  className="hero-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  style={{ margin: 0 }}
                >
                  {titles[titleIndex]}
                </motion.h2>
              </AnimatePresence>
            </div>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              I am a results-driven Software Developer leveraging a strong foundation in full-stack engineering to architect and build scalable, user-centric digital experiences. Let's create something extraordinary.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a href="#projects" className="btn btn-primary">
                View Projects <FiArrowRight />
              </a>
              <div className="social-links">
                <motion.a
                  href="https://github.com/Durgeshh06"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <FiGithub size={24} />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/durgesh-choudhary-143a32333/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                >
                  <FiLinkedin size={24} />
                </motion.a>
                <motion.a
                  href="mailto:choudharydurgesh850@gmail.com"
                  className="social-icon"
                  whileHover={{ scale: 1.2 }}
                >
                  <FiMail size={24} />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
