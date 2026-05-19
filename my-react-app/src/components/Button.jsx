import React from 'react';
import './Button.css';

const Button = ({ children, onClick, type = 'button', variant = 'primary', size = 'medium', as: Component = 'button', ...props }) => {
  const className = `button ${variant} ${size}`;
  return (
    <Component type={Component === 'button' ? type : undefined} onClick={onClick} className={className} {...props}>
      {children}
    </Component>
  );
};

export default Button;