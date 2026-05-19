import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    // Apply the theme class to the body element for global styling
    document.body.classList.toggle('dark-theme', isDark);
  }, [isDark]);

  return (
    <nav className="navbar">
      <div className="container flex-between">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="ServerStack Logo" className="navbar-logo" />
          ServerStack
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          <div className={isOpen ? 'bar1 change' : 'bar1'}></div>
          <div className={isOpen ? 'bar2 change' : 'bar2'}></div>
          <div className={isOpen ? 'bar3 change' : 'bar3'}></div>
        </div>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <ul>
            <li>
              <NavLink to="/" onClick={closeMenu}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/hardware" onClick={closeMenu}>Hardware</NavLink>
            </li>
            <li>
              <NavLink to="/servers" onClick={closeMenu}>Servers</NavLink>
            </li>
            <li>
              <NavLink to="/pricing" onClick={closeMenu}>Pricing</NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={closeMenu}>About</NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
            </li>
            <li className="navbar-login">
              <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
            </li>
            <li className="theme-toggle-item">
              <div className="theme-switcher">
                <button 
                  className={`theme-btn light ${!isDark ? 'active' : ''}`} 
                  onClick={() => setIsDark(false)}
                >White</button>
                <button 
                  className={`theme-btn dark ${isDark ? 'active' : ''}`} 
                  onClick={() => setIsDark(true)}
                >Dark</button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;