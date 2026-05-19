import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Button from './Button';
import './Pricing.css';

// Dummy data for pricing plans
const pricingPlans = [
  { id: 1, name: 'Standard Instance', price: '45.00', features: ['4 vCPU', '16GB RAM', '100GB NVMe', '1Gbps Uplink'], popular: false },
  { id: 2, name: 'Enterprise Dedicated', price: '189.00', features: ['16 Cores', '64GB RAM', '1TB RAID-10', '10Gbps Uplink', 'DDoS Protection'], popular: true },
  { id: 3, name: 'HPC Powerhouse', price: '450.00', features: ['64 Cores', '256GB RAM', '4TB NVMe', '20Gbps Uplink', 'Expert Support'], popular: false },
];

const Pricing = () => {
  return (
    <div className="pricing-page section-padding">
      <div className="container">
        <Header title="Server Infrastructure Pricing" subtitle="Predictable costs for your mission-critical applications" />

        <div className="pricing-cards-grid">
          {pricingPlans.map(plan => (
            <div className={`pricing-card ${plan.popular ? 'popular' : ''}`} key={plan.id}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price-display">
                <span className="currency">$</span>
                <span className="amount">{plan.price}</span>
                <span className="per-meal">/mo</span>
              </div>
              <ul className="features-list">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Button as={Link} to="/hardware" variant="primary" size="large">
                Choose Plan
              </Button>
            </div>
          ))}
        </div>

        <div className="pricing-note text-center">
          <p>All plans include free delivery. Cancel anytime.</p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;