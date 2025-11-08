import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="experience" className="portfolio-section">
      {/* Animated Glow Blobs */}
      <div className="glow-blob glow-blob-1"></div>
      <div className="glow-blob glow-blob-2"></div>

      <div style={{ maxWidth: '1200px', width: '100%', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 
            className="gradient-text" 
            style={{ 
              fontSize: '48px', 
              marginBottom: '60px', 
              textAlign: 'center' 
            }}
          >
            Experience
          </h2>

          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: 'var(--gradient-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Briefcase size={32} color="white" />
              </div>

              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontSize: '28px',
                    marginBottom: '8px',
                    color: 'white',
                    fontWeight: '600',
                  }}
                >
                  SQL Developer
                </h3>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    marginBottom: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={18} className="gradient-text" />
                    <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '16px' }}>
                      Prodapt Solution
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={18} className="gradient-text" />
                    <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '16px' }}>
                      May 2023 - Present
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    height: '2px',
                    background: 'var(--gradient-primary)',
                    marginBottom: '20px',
                    opacity: 0.3,
                  }}
                />

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  {[
                    'Designed and managed database schemas, tables, and relationships',
                    'Wrote efficient SQL queries, joins, and stored procedures',
                    'Created triggers, views, and functions for automated data processing',
                    'Optimized database performance using indexing and query tuning',
                    'Integrated SQL databases with front-end or backend applications',
                    'Ensured data security, consistency, and backup integrity',
                    'Supported reporting and analytics with custom queries and dashboards',
                    'Collaborated with developers and stakeholders to streamline data flows',
                  ].map((responsibility, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: '16px',
                        lineHeight: '1.6',
                      }}
                    >
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: 'var(--gradient-primary)',
                          marginTop: '8px',
                          flexShrink: 0,
                        }}
                      />
                      <span>{responsibility}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
