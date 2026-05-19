import React, { useState } from 'react';
import Header from './Header';
import Button from './Button';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page section-padding">
      <div className="container">
        <Header title="Contact Us" subtitle="We'd love to hear from you!" />

        <div className="contact-content-grid">
          <div className="contact-form-container">
            <h3>Send us a message</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
              <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
              <textarea name="message" placeholder="Your Message" rows="6" value={formData.message} onChange={handleChange} required></textarea>
              <Button type="submit" variant="primary">Send Message</Button>
            </form>
          </div>

          <div className="company-details">
            <h3>Our Details</h3>
            <p><strong>Address:</strong> 123 Health Street, Wellness City, 12345</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Email:</strong> info@ServerStack.com</p>
            <p><strong>Business Hours:</strong> Mon - Fri: 9:00 AM - 5:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;