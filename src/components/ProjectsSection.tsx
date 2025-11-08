import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Movies Search App',
    description:'A full-featured movie search application using React that integrates with the OMDB API. The application should allow users to search for movies, view detailed information, and manage a list of favorites.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
    tags: ['React', 'CSS', 'HTML','REST API' ],
    liveUrl: 'https://movie-ser-app.netlify.app/',
    githubUrl: 'https://github.com/Rakesh6382/MovieSearchApp.git',
  },
  {
    title: 'Memory Game',
    description: 'Memory Game where players flip cards to find matching pairs. This game should  be created using HTML for structure, CSS for styling, and JavaScript (DOM manipulation) for game logic.',
    image: '/public/memorygame.jpg',
    tags: ['HTML','CSS','JAVASCRIPT'],
    liveUrl: 'https://memorygamefilp.netlify.app/',
    githubUrl: 'https://github.com/Rakesh6382/Rakesh/tree/main/memory%20game',
  },
  {
    title: 'Add to Cart Task Using Modal',
    description: 'A ReactJS application that fetches product data from the Fake Store API and allows users to add products to the cart through a modal interface.',
    image: '/public/card.jpg',
    tags: ['React', 'REST API', 'HTML','Tailwind CSS'],
    liveUrl: 'https://cart-taskmodel.netlify.app/',
    githubUrl: 'https://github.com/Rakesh6382/Cart-task-model',
  },
  {
    title: 'Income Expense Calculator Task',
    description: 'A fully functional Income Expense Calculator using HTML, CSS, and JavaScript. This project should allow the users to add, edit, and delete income and expense entries, providing an overview of their financial status. The project will implement CRUD (Create, Read, Update, Delete) operations to manage the data.',
    image: '/public/income.jpg',
    tags: ['React', 'HTML', 'CSS'],
    liveUrl: 'https://incomeexpens.netlify.app/',
    githubUrl: 'https://github.com/Rakesh6382/Rakesh',
  },
  {
    title: 'Invoice Builder',
    description: 'A responsive React app to create and manage invoices with auto calculations and PDF export.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop',
    tags: [ 'React JS','TailwindCSS for styling','React Hooks for state management','jsPDF or html2pdf.js for PDF export'],
    liveUrl: 'https://invoicebuild-billing.netlify.app/',
    githubUrl: 'https://github.com/Rakesh6382/Invoice-Builder',
  },
  {
    title: 'Smart Expense Tracker',
    description: 'A React app to track, filter, and analyze daily expenses by category with charts and localStorage persistence.',
    image: '/public/smart.webp',
    tags: ['React', 'HTML', 'CSS', 'Bootstrap'],
    liveUrl: 'https://expense-entries.netlify.app/',
    githubUrl: 'https://github.com/Rakesh6382/Smart-Expense-Tracker',
  },
];

const ProjectsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="portfolio-section" id="projects" ref={ref}>
      <div className="glow-blob glow-blob-3"></div>
      
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1400px', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>
            Featured Projects
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
            Here are some of my recent works
          </p>
        </motion.div>

        <div className="grid-container grid-3">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div style={{ overflow: 'hidden' }}>
                <img src={project.image} alt={project.title} />
              </div>
              
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#fff' }}>
                  {project.title}
                </h3>
                <p style={{ color: '#94a3b8', marginBottom: '15px', lineHeight: 1.6 }}>
                  {project.description}
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      style={{
                        padding: '5px 12px',
                        background: 'rgba(20, 184, 166, 0.1)',
                        border: '1px solid rgba(20, 184, 166, 0.3)',
                        borderRadius: '15px',
                        fontSize: '0.85rem',
                        color: '#14b8a6',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <a
                    href={project.liveUrl}
                    className="neon-button"
                    style={{ 
                      padding: '10px 20px', 
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="neon-button"
                    style={{ 
                      padding: '10px 20px', 
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Github size={16} /> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
