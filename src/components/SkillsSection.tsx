import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills = [
  'React',
  'JavaScript',
  'CSS',
  'HTML',
  'MySQL',
  'MongoDB',
  'Node.js',
  'Express.js',
  'Bootstrap',
];

const SkillsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="portfolio-section" id="skills" ref={ref}>
      <div className="glow-blob glow-blob-1"></div>
      
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1000px', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>
            My Skills
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
            Technologies I work with
          </p>
        </motion.div>

        <motion.div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '15px',
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-tag"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {skill}
            </div>
          ))}
        </motion.div>

        <motion.div
          className="glass-card"
          style={{ marginTop: '60px', textAlign: 'center' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Always Learning</h3>
          <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
            I'm constantly exploring new technologies and methodologies to stay current 
            with industry trends. Currently diving deeper into cloud architecture, 
            microservices, and advanced React patterns.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
