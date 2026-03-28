import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiDatabase } from 'react-icons/fi';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>
        
        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <p>
              I am a dedicated Software Developer with a robust focus on building performant and responsive web applications. Having cultivated a deep understanding of modern web architectures, I excel at translating complex requirements into seamless, intuitive user experiences.
            </p>
            <p>
              My expertise spans both front-end and back-end ecosystems, empowering me to architect comprehensive solutions from the database to the browser. I integrate clean coding practices with scalable frameworks to deliver high-quality products.
            </p>
            <p>
              Currently pursuing my B.Tech in Computer Science with a specialization in Artificial Intelligence, I continuously leverage cutting-edge methodologies and rigorous problem-solving skills to engineer innovative software solutions.
            </p>
          </motion.div>

          <motion.div 
            className="about-cards"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="about-card glass-panel"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="about-card-icon"><FiLayout size={28} /></div>
              <h3>Front-End</h3>
              <p>Building responsive, interactive, and accessible UI with modern React and CSS patterns.</p>
            </motion.div>
            <motion.div 
              className="about-card glass-panel"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="about-card-icon"><FiDatabase size={28} /></div>
              <h3>Back-End</h3>
              <p>Engineering highly scalable data architectures and robust server-side logic APIs.</p>
            </motion.div>
            <motion.div 
              className="about-card glass-panel"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="about-card-icon"><FiCode size={28} /></div>
              <h3>Systems Engineering</h3>
              <p>Approaching complex challenges with analytical thinking and rigorous algorithmic design.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
