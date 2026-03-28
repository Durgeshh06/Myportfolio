import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-content">
          <motion.div
            className="contact-info glass-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <h3>Let's Connect</h3>
            <p className="contact-desc">
              Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="info-items">
              <div className="info-item">
                <FiMail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <a href="mailto:choudharydurgesh850@gmail.com">choudharydurgesh850@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <FiPhone className="info-icon" />
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+916232573332">+91 6232573332</a>
                </div>
              </div>

              <div className="info-item">
                <FiMapPin className="info-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Jabalpur, MP, India</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <motion.a
                href="https://github.com/Durgeshh06"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <FiGithub />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/durgesh-choudhary-143a32333/"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                whileHover={{ scale: 1.15, rotate: -5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <FiLinkedin />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/durgeshh.08"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                whileHover={{ scale: 1.15, rotate: -5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <FiInstagram />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
