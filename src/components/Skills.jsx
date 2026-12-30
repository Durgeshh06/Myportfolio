import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Front-end',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React.js']
    },
    {
      title: 'Back-end / DB',
      skills: ['Python', 'Django', 'MySQL', 'SQLite']
    },
    {
      title: 'Wordpress  & E-commerce',
      skills: ['WordPress', 'WooCommerce', 'Elementor', 'Hostinger', 'Domain connection']
    },
    {
      title: 'Other Languages & Tools',
      skills: ['C++', 'VS Code', 'Git', 'GitHub',]
    },
  ];

  return (
    <section id="skills" className="section bg-light">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Technical Skills
        </motion.h2>

        <div className="skills-grid ">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="skill-category glass-panel"
              initial={{ opacity: 0, y: 0 }}
              whileInView={{ opacity: 1, y: 0  }}
              viewport={{ once: true, margin: "50px" }}
              whileHover={{ y: -7, boxShadow: "0 10px 30px  var(--accent-color)" }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    className="skill-tag"
                    whileHover={{ scale: 2.1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
