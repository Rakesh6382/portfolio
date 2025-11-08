import { motion } from 'framer-motion';
import Hero3D from './Hero3D';



const HeroSection = () => {
  
  return (
    
    
    <section className="portfolio-section" id="home">
      <div className="glow-blob glow-blob-1"></div>
      <div className="glow-blob glow-blob-2"></div>
      
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', width: '100%' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '30px', 
          alignItems: 'center',
          padding: '0 40px'
        }}>
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              style={{
                fontSize: '3.5rem',
                fontWeight: 'bold',
                marginBottom: '20px',
                lineHeight: 1.2,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              
              
              Hi, I'm <span className="gradient-text">Rakesh</span>
            </motion.h1>
            
            <motion.p
              style={{
                fontSize: '1.25rem',
                color: '#94a3b8',
                marginBottom: '30px',
                lineHeight: 1.6,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              A passionate Full-Stack Developer with 3 years of professional experience as an 
              SQL Developer. I specialize in building scalable and visually engaging web applications using React, Node.js, and modern web technologies. 
              My background in database design and optimization allows me to craft solutions that are not only beautiful but also efficient, reliable, and performance-driven. 
              I’m passionate about transforming complex problems into simple, intuitive digital experiences.
            </motion.p>

            <motion.div
              style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a href="#projects" className="neon-button">
                View Projects
              </a>
              <a href="/public/resumerakesh.pdf" download className="neon-button">
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Right side - 3D element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <img 
  src="/public/rakesh.jpeg" 
  alt="Rakesh" 
  style={{
    width: '100%',
    maxWidth: '400px',
    borderRadius: '20px',
    boxShadow: '0 0 25px rgba(0, 255, 255, 0.3)',
    objectFit: 'cover'
  }} 
/>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
