import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import emailjs from 'emailjs-com';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { toast } from 'sonner';

const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace these with your actual EmailJS credentials
      // Get them from https://www.emailjs.com/
      await emailjs.send(
  'service_x1y2z3a',     // ← your Service ID
  'template_b4c5d6e',    // ← your Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
  },
  'V9AbCdEfGh12345'      // ← your Public Key
);


      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error('EmailJS error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="portfolio-section" id="contact" ref={ref}>
      <div className="glow-blob glow-blob-1"></div>
      
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1000px', padding: '0 40px' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>
            Get In Touch
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
            Let's work together on your next project
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="neon-button"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  opacity: isSubmitting ? 0.6 : 1,
                }}
              >
                <Send size={18} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card" style={{ marginBottom: '30px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Connect With Me</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.6, marginBottom: '25px' }}>
                I'm always open to discussing new projects, creative ideas, or opportunities 
                to be part of your vision. Feel free to reach out!
              </p>

              <div style={{ display: 'flex', gap: '15px' }}>
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=rrak37458@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="social-icon"
>
  <Mail size={22} />
</a>

                <a href="https://www.linkedin.com/in/rakeshmarappan/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <Linkedin size={22} />
                </a>
                <a href="https://github.com/Rakesh6382?tab=repositories" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <Github size={22} />
                </a>
              </div>
            </div>

            <div className="glass-card">
              <h4 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Download Resume</h4>
              <p style={{ color: '#94a3b8', marginBottom: '15px', fontSize: '0.95rem' }}>
                Get a detailed overview of my experience and skills
              </p>
              <a href="/public/resumerakesh.pdf" download className="neon-button" style={{ fontSize: '14px', padding: '12px 25px' }}>
                Download PDF
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
