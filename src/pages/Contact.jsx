import { motion } from 'framer-motion';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Get in <span className="text-gradient">Touch</span>
        </motion.h1>
      </div>

      <div className="contact-container">
        <motion.div 
          className="contact-info glass-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2>Contact Information</h2>
          <p className="text-muted">We'd love to hear from you. Reach out via the form or use our contact details below.</p>
          
          <div className="info-item">
            <span className="material-symbols-rounded text-accent">location_on</span>
            <p>123 AI Boulevard, Silicon Hub, CA 94000</p>
          </div>
          <div className="info-item">
            <span className="material-symbols-rounded text-accent">mail</span>
            <p>hello@ainexus.test</p>
          </div>
          <div className="info-item">
            <span className="material-symbols-rounded text-accent">phone</span>
            <p>+1 (555) 123-4567</p>
          </div>
        </motion.div>

        <motion.div 
          className="contact-form-wrapper glass-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {submitted ? (
            <div className="success-message">
              <span className="material-symbols-rounded text-success">check_circle</span>
              <h3>Message Sent Successfully!</h3>
              <p>We'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  required 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea 
                  required 
                  rows="5"
                  placeholder="How can we help?"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full">Send Message</button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
