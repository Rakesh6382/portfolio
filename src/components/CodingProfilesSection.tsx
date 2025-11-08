import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Github, Trophy, Terminal } from 'lucide-react';

const profiles = [
  {
    name: 'GitHub',
    icon: Github,
    description: 'Open source contributions',
    stats: '50+ repositories',
    url: 'https://github.com',
    color: '#14b8a6',
  },
  {
    name: 'LeetCode',
    icon: Code2,
    description: 'Problem solving',
    stats: '50+ problems solved',
    url: 'https://leetcode.com',
    color: '#ec4899',
  },
  {
    name: 'Guvi',
    icon: Trophy,
    description: 'Competitive coding',
    stats: '4 star rating',
    url: 'https://www.guvi.in/code-kata/',
    color: '#a855f7',
  },
];

const CodingProfilesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="portfolio-section" id="profiles" ref={ref}>
      <div className="glow-blob glow-blob-3"></div>
      
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1000px', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>
            Coding Profiles
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
            Connect with me on various platforms
          </p>
        </motion.div>

        <div className="grid-container grid-2">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={index}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-badge"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: `linear-gradient(135deg, ${profile.color}, rgba(168, 85, 247, 0.5))`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={30} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '5px', color: '#fff' }}>
                    {profile.name}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '3px' }}>
                    {profile.description}
                  </p>
                  <p style={{ color: profile.color, fontSize: '0.85rem', fontWeight: '600' }}>
                    {profile.stats}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;
