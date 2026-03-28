import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Durgesh<span>.</span>
            </a>
            <p className="footer-desc">
              Building beautiful, functional, and scalable modern web experiences. Reach out if you want to create something extraordinary together.
            </p>
          </div>
          
          <div className="footer-links-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#experience">Experience</a></li>
            </ul>
          </div>
          
          <div className="footer-social-col">
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-socials">
              <a href="https://github.com/Durgeshh06" target="_blank" rel="noreferrer" className="footer-social-link">
                <FiGithub />
              </a>
              <a href="https://www.linkedin.com/in/durgesh-choudhary-143a32333/" target="_blank" rel="noreferrer" className="footer-social-link">
                <FiLinkedin />
              </a>
              <a href="mailto:choudharydurgesh850@gmail.com" className="footer-social-link">
                <FiMail />
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Durgesh Choudhary. All rights reserved.
          </p>
          <button onClick={scrollToTop} className="back-to-top" aria-label="Back to top">
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
