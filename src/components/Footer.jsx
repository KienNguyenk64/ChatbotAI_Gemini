import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="navbar-logo">
            <span className="material-symbols-rounded logo-icon">robot_2</span> 
            AI Nexus
          </Link>
          <p>Empowering the future with artificial intelligence.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-social">
          <h4>Connect</h4>
          <a href="#" className="social-link">Twitter</a>
          <a href="#" className="social-link">LinkedIn</a>
          <a href="#" className="social-link">GitHub</a>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} AI Nexus. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
