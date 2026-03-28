import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'AI Career Coach',
      description: 'An intelligent platform providing personalized career coaching. Leveraged React and Django to build a dynamic application with robust REST API integration.',
      tags: ['React', 'Django', 'Python', 'Tailwind CSS'],
      github: '#',
      live: '#'
    },
    {
      title: 'Malaria Detection Web App',
      description: 'A Django-based web application capable of detecting malaria from cell images using a custom machine learning model for high-accuracy image classification.',
      tags: ['Django', 'Machine Learning', 'Python', 'OpenCV'],
      github: '#',
      live: '#'
    },
    {
      title: 'Premium WordPress Solutions',
      description: 'Developed multiple enterprise-grade WordPress web applications tailored to specific client business needs, featuring custom Elementor setups and optimized SEO.',
      tags: ['WordPress', 'Elementor', 'PHP', 'SEO'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="section bg-light">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              className="project-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <div className="project-links">
                    <motion.a href={project.github} whileHover={{ scale: 1.1, color: "var(--accent-color)" }}>
                      <FiGithub size={20} />
                    </motion.a>
                    <motion.a href={project.live} whileHover={{ scale: 1.1, color: "var(--accent-color)" }}>
                      <FiExternalLink size={20} />
                    </motion.a>
                  </div>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
