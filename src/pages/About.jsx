import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          About <span className="text-gradient">AI Nexus</span>
        </motion.h1>
      </div>

      <div className="about-content">
        <motion.div 
          className="about-text glass-card"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2>Pioneering the AI Frontier</h2>
          <p>
            At AI Nexus, we believe in the transformative power of artificial intelligence to elevate human potential and streamline digital interactions.
          </p>
          <p>
            Born from a vision to make complex AI intuitive and accessible, our core product is an advanced chatbot widget capable of understanding deep contexts and delivering human-like reasoning. We empower developers and businesses to focus on what matters most, leaving the heavy lifting of user interaction and data analysis to our models.
          </p>
          <div className="stats-container">
            <div className="stat-item">
              <h3>99.9%</h3>
              <span>Uptime</span>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <span>Support</span>
            </div>
            <div className="stat-item">
              <h3>1M+</h3>
              <span>Conversations</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="image-placeholder animate-pulse">
            <span className="material-symbols-rounded text-6xl text-accent">language</span>
            <p>Global Intelligence Network</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
