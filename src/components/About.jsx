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
              Hi, I'm Durgesh Choudhary, a passionate Full-Stack Developer with a strong interest in building modern, responsive, and user-friendly web applications. I specialize in technologies like Python, Django, React.js, JavaScript, HTML, CSS, and SQL, with hands-on experience in developing frontend interfaces and backend solutions.            </p>
            <p>
              I have professional experience working with WordPress, website development, domain management, hosting, and SEO optimization. I enjoy turning creative ideas into practical digital solutions while focusing on clean code, performance, and user experience.
            </p>
            <p>
              As a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, I'm continuously exploring new technologies and improving my development skills. I believe in learning by building real-world projects, solving problems, and embracing new challenges. </p>
            <p>My goal is to grow as a skilled Full-Stack Developer and contribute to innovative projects that make a meaningful impact.</p>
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
