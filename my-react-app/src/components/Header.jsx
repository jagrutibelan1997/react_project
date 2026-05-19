import React from 'react';
import './Header.css';

const Header = ({ title, subtitle }) => {
  return (
    <div className="header-section text-center">
      {subtitle && <p className="header-subtitle">{subtitle}</p>}
      {title && <h2 className="header-title">{title}</h2>}
    </div>
  );
};

export default Header;