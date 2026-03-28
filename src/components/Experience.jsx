import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Wordpress Developer',
      company: 'MBG Card PVT LTD',
      date: 'December 2025 - March 2026',
      location: 'In Office',
      details: [
        'Architected and deployed multiple enterprise-grade WordPress web applications, translating business requirements into scalable platforms.',
        'Administered comprehensive web hosting infrastructure and domain configurations, ensuring high uptime and optimal server performance.',
        'Executed tactical SEO strategies and continuous performance optimizations, significantly enhancing organic search visibility.'
      ]
    },
    {
      role: 'Front-End Intern',
      company: '1Stopai',
      date: 'March 2024 - April 2024',
      location: 'Remote',
      details: [
        'Engineered responsive user interfaces leveraging modern HTML5, CSS3, and JavaScript best practices across diverse project portfolios.',
        'Collaborated in agile environments to prototype and rigorously evaluate core UI components, optimizing the overall user experience.',
        'Acquired and applied advanced front-end development architectures, significantly accelerating internal project delivery timelines.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="timeline-dot">
                <FiBriefcase />
              </div>
              <motion.div
                className="timeline-content glass-panel"
                whileHover={{ scale: 1.02, x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                  </div>
                  <div className="timeline-meta">
                    <span className="timeline-date"><FiCalendar className="meta-icon" /> {exp.date}</span>
                    <span className="timeline-location">{exp.location}</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  {exp.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
