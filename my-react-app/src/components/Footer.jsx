import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../assets/logo.png'; // Assuming you have a logo

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/">
              <img src={logo} alt="ServerStack Logo" className="footer-logo" />
            </Link>
            
            <p>&copy; {new Date().getFullYear()} ServerStack Infrastructure. All rights reserved.</p>
          </div>
          <nav className="footer-nav">
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </nav>

 <nav className="footer-nav">
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </nav>

           <nav className="footer-nav">
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </nav>
          <div className="footer-social">
            {/* Add social media links here */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;