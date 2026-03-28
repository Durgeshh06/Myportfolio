import { motion } from 'framer-motion';
import { FiBook, FiAward } from 'react-icons/fi';
import './Education.css';

const Education = () => {
  const educationList = [
    {
      degree: 'B.Tech in Computer Science, Artificial Intelligence',
      institution: 'Baderia Global Engineering college',
      location: 'Jabalpur, MP',
      period: 'Present'
    },
    {
      degree: 'Diploma in Computer Science',
      institution: 'Kalaniketan Polytechnik College',
      location: 'Jabalpur, MP',
      period: 'Aug 2020 - May 2023'
    },
    {
      degree: '12th from Math Science',
      institution: 'Swami Vivekanand higher secoundry school',
      location: 'Jabalpur, MP',
      period: 'Aug 2020'
    }
  ];

  const certifications = [
    'Fullstck Web Devlopment Certificate - At miracle infoserv',
    'Front-End Developer Certificate - At miracle infoserv'
  ];

  return (
    <section id="education" className="section bg-light">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Education & Certifications
        </motion.h2>

        <div className="education-grid">
          <div className="education-col">
            <h3 className="col-title"><FiBook className="col-icon" /> Education</h3>
            <div className="edu-list">
              {educationList.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="edu-item glass-panel"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h4>{item.degree}</h4>
                  <p className="institution">{item.institution}</p>
                  <div className="edu-meta">
                    <span>{item.location}</span>
                    <span className="edu-period">{item.period}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="cert-col">
            <h3 className="col-title"><FiAward className="col-icon" /> Certifications</h3>
            <div className="cert-list">
              {certifications.map((cert, index) => (
                <motion.div 
                  key={index} 
                  className="cert-item glass-panel"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{cert}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
