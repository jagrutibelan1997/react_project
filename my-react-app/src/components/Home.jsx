import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Button from './Button';
import './Home.css';

// Dummy data for hero slider
const heroSlides = [
  {
    id: 1,
    title: 'Enterprise-Grade Hardware & Server Solutions',
    description: 'High-performance infrastructure designed for scalability and 99.9% uptime.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1500&q=80',
    ctaText: 'View Hardware',
    ctaLink: '/hardware'
  },
  {
    id: 2,
    title: 'Dedicated GPU & Compute Power',
    description: 'Next-generation processing units for AI, rendering, and data science.',
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1500&q=80',
    ctaText: 'Explore Servers',
    ctaLink: '/servers'
  },
  {
    id: 3,
    title: 'Secure & Scalable Data Centers',
    description: 'Global reach with local presence. Build your stack on our reliable network.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1500&q=80',
    ctaText: 'Check Pricing',
    ctaLink: '/pricing'
  }
];

// Dummy data for demonstration
const featuredMealPlans = [
  { id: 1, name: 'Bare Metal Servers', description: 'Raw compute power with full root access and zero virtualization.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80://images.unsplash.com/photo-1587407622272-3567f474018b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80' },
  { id: 2, name: 'Managed Cloud', description: 'Fully scalable cloud infrastructure with automated scaling.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80' },
  { id: 3, name: 'High-Storage Arrays', description: 'Petabyte-scale storage solutions for enterprise data.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80' },
];

const healthyFoodCards = [
  { id: 1, title: '99.9% Uptime SLA', description: 'Redundant power and cooling systems for maximum reliability.', icon: '⚡' },
  { id: 2, title: 'Global Connectivity', description: 'Tier-1 carriers and low-latency peering around the globe.', icon: '🌐' },
  { id: 3, title: '24/7 Expert Support', description: 'On-site technicians and remote smart hands support.', icon: '🛠️' },
  { id: 4, title: 'Security First', description: 'SOC2 compliant facilities with biometric access control.', icon: '🔒' },
];

const testimonials = [
{ id: 1, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 2, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 3, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 4, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 5, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 6, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 4, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 5, name: 'TechSolutions Inc.', feedback: 'Switching to ServerStack hardware improved our deployment times by 40%.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cfdfeeab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
{ id: 6, name: 'Cloud Architects', feedback: 'Their dedicated GPU servers are the backbone of our AI training pipelines.', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b8646d189c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&h=80&q=80' },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const goToNextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % heroSlides.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + heroSlides.length) % heroSlides.length);
  };

  const currentHero = heroSlides[currentSlide];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${currentHero.image})` }}>
        <div className="container">
          <div className="hero-content" key={currentSlide}>
            <h1>{currentHero.title}</h1>
            <p>{currentHero.description}</p>
            <Button as={Link} to={currentHero.ctaLink} variant="primary" size="large">
              {currentHero.ctaText}
            </Button>
          </div>
          <div className="slider-controls">
            <button className="slider-arrow prev" onClick={goToPrevSlide}>&#10094;</button>
            <button className="slider-arrow next" onClick={goToNextSlide}>&#10095;</button>
            <div className="slider-dots">
              {heroSlides.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Meal Plans Section */}
      <section className="featured-meal-plans section-padding">
        <div className="container">
          <Header title="Our Performance Hardware" subtitle="Built for the most demanding workloads" />
          <div className="meal-plan-cards">
            {featuredMealPlans.map(plan => (
              <div className="meal-plan-card" key={plan.id}>
                <img src={plan.image} alt={plan.name} />
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
                <Button as={Link} to="/hardware" variant="secondary" size="small">
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us section-padding bg-color-secondary">
        <div className="container text-center">
          <Header title="Why Choose ServerStack?" subtitle="The foundation for your digital growth" />
          <div className="choose-us-grid">
            {healthyFoodCards.map(card => (
              <div className="choose-us-card" key={card.id}>
                <span className="card-icon">{card.icon}</span>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <Header title="Trusted by Industry Leaders" subtitle="Powering companies of all sizes" />
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div className="testimonial-card" key={testimonial.id}>
                <img src={testimonial.avatar} alt={testimonial.name} className="testimonial-avatar" />
                <p className="testimonial-feedback">"{testimonial.feedback}"</p>
                <p className="testimonial-name">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="pricing-preview-section section-padding bg-color-secondary">
        <div className="container text-center">
          <Header title="Transparent Infrastructure Pricing" subtitle="Scale your resources without hidden fees" />
          <p>Instance pricing starting from $0.01/hour. <Link to="/pricing">Calculate your costs</Link>.</p>
          <Button as={Link} to="/pricing" variant="primary">View Pricing</Button>
        </div>
      </section>
    </div>
  );
};

export default Home;