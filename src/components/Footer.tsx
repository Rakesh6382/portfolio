const Footer = () => {
  return (
    <footer className="footer">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '20px' }}>
          <nav
            style={{
              display: 'flex',
              gap: '30px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="#home"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
            >
              Home
            </a>
            <a
              href="#projects"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
            >
              Projects
            </a>
            <a
              href="#skills"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
            >
              Skills
            </a>
            <a
              href="#articles"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
            >
              Articles
            </a>
            <a
              href="#contact"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
            >
              Contact
            </a>
          </nav>
        </div>

        {/* ✅ Replace your bottom div with this animated text */}
        <div
          style={{
            paddingTop: '5px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#64748b',
            fontSize: '0.9rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >

          <style>{`
            @keyframes glowText {
              0% { opacity: 0.8; filter: drop-shadow(0 0 5px rgba(168,85,247,0.4)); }
              50% { opacity: 1; filter: drop-shadow(0 0 15px rgba(96,165,250,0.8)); }
              100% { opacity: 0.8; filter: drop-shadow(0 0 5px rgba(236,72,153,0.5)); }
            }
          `}</style>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
