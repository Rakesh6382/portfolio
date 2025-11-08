import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BookOpen } from 'lucide-react';

const articles = [
  {
    title: 'Building Scalable React Applications',
    date: 'March 2024',
    excerpt: 'Best practices for structuring large React applications with maintainable code architecture.',
    readTime: '8 min read',
  },
  {
    title: 'Mastering Async JavaScript',
    date: 'February 2024',
    excerpt: 'A deep dive into Promises, async/await, and handling asynchronous operations effectively.',
    readTime: '10 min read',
  },
  {
    title: 'CSS Grid vs Flexbox: When to Use What',
    date: 'January 2024',
    excerpt: 'Understanding the differences and use cases for modern CSS layout techniques.',
    readTime: '6 min read',
  },
  {
    title: 'Database Design Principles',
    date: 'December 2023',
    excerpt: 'Essential concepts for designing efficient and scalable database schemas.',
    readTime: '12 min read',
  },
];

const ArticlesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="portfolio-section" id="articles" ref={ref}>
      <div className="glow-blob glow-blob-2"></div>
      
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1000px', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>
            Featured Articles
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
            Thoughts and tutorials on web development
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          {articles.map((article, index) => (
            <motion.div
              key={index}
              className="article-card"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #14b8a6, #a855f7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <BookOpen size={24} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '8px', color: '#fff' }}>
                    {article.title}
                  </h3>
                  <p style={{ color: '#94a3b8', marginBottom: '10px', lineHeight: 1.6 }}>
                    {article.excerpt}
                  </p>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: '#64748b' }}>
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
