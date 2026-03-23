import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="material-symbols-rounded">stars</span>
            Introducing Next-Gen AI
          </motion.div>
          <h1 className="hero-title">
            Unlock the power of <span className="text-gradient glitch" data-text="Artificial Intelligence">Artificial Intelligence</span>
          </h1>
          <p className="hero-subtitle">
            Experience smart conversations, automate tasks, and elevate your workflow with our advanced AI chatbot technology.
          </p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">
              Explore Services
              <span className="material-symbols-rounded">arrow_forward</span>
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Us
            </Link>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="glass-card hero-glass-card">
            <div className="mockup-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="mockup-body">
              <div className="mockup-line w-3/4"></div>
              <div className="mockup-line w-full"></div>
              <div className="mockup-line w-5/6"></div>
              <div className="mockup-response">
                <span className="material-symbols-rounded">robot_2</span>
                <div className="response-lines">
                  <div className="mockup-line w-full"></div>
                  <div className="mockup-line w-4/5"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="features-section">
        <div className="section-header">
          <h2>Why Choose AI Nexus?</h2>
          <p>We provide state-of-the-art AI solutions tailored for modern businesses.</p>
        </div>
        <div className="features-grid">
          {[
            { icon: 'speed', title: 'Lightning Fast', desc: 'Get instant responses powered by optimized AI infrastructure.' },
            { icon: 'security', title: 'Secure & Private', desc: 'Your data is encrypted and handled with enterprise-grade security.' },
            { icon: 'insights', title: 'Smart Analytics', desc: 'Extract meaningful insights from your conversations instantly.' }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              className="feature-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon">
                <span className="material-symbols-rounded">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
