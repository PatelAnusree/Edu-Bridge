import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';
import '../../styles/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand footer-panel">
            <p className="footer-kicker">EduBridge</p>
            <h3>Connect. Learn. Grow.</h3>
            <p>
              Connecting students with verified mentors through intelligent matching,
              quiz-driven level detection, and personalized learning paths.
            </p>
            <div className="social-links">
              <a href="#facebook" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#twitter" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className="footer-section footer-panel">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/register/student">Register as Student</Link></li>
              <li><Link to="/register/mentor">Register as Mentor</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          <div className="footer-section footer-panel footer-contact-panel">
            <h3>Contact</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FiMail />
                <div>
                  <span className="contact-label">Email</span>
                  <span>support@edubridge.com</span>
                </div>
              </div>
              <div className="contact-item">
                <FiPhone />
                <div>
                  <span className="contact-label">Phone</span>
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
              <div className="contact-item">
                <FiMapPin />
                <div>
                  <span className="contact-label">Address</span>
                  <span>123 Education St, Learning City, LC 12345</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} EduBridge. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
