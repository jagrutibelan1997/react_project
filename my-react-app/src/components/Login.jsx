import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Button from './Button';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    alert('Login functionality is not yet implemented.');
    // In a real app, you would send this to an authentication API
  };

  return (
    <div className="login-page section-padding flex-center">
      <div className="login-container">
        <Header title="Welcome Back!" subtitle="Log in to your ServerStack account" />
        <form className="login-form" onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <Button type="submit" variant="primary" size="large">Login</Button>
        </form>
        <p className="signup-link">Don't have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
};

export default Login;