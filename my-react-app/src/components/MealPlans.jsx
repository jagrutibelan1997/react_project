import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Button from './Button';
import './MealPlans.css';

// Dummy data for meal plans
const mealPlansData = [
  { id: 1, name: 'NVMe Storage Node', description: 'Optimized for high-throughput database workloads.', price: '299.00', meals: '/month', image: 'https://images.unsplash.com/photo-1587407622272-3567f474018b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80' },
  { id: 2, name: 'GPU Cluster Module', description: 'NVIDIA H100 ready rack configurations.', price: '1,499.00', meals: '/month', image: 'https://images.unsplash.com/photo-1629904853716-9f146fd25562?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80' },
  { id: 3, name: 'Edge Gateway 5000', description: 'Ruggedized hardware for distributed compute.', price: '89.00', meals: '/month', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80' },
  { id: 4, name: 'High-Density Rack', description: 'Multi-node server blades for enterprise scale.', price: '3,200.00', meals: '/month', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250&q=80' },
];

const MealPlans = () => {
  return (
    <div className="meal-plans-page section-padding">
      <div className="container">
        <Header title="Data Center Hardware" subtitle="Professional hardware solutions for every scale" />
        <div className="meal-plan-cards-grid">
          {mealPlansData.map(plan => (
            <div className="meal-plan-card" key={plan.id}>
              <img src={plan.image} alt={plan.name} className="meal-plan-image" />
              <div className="card-content">
                <h3>{plan.name}</h3>
                <p className="description">{plan.description}</p>
                <div className="price-info">
                  <span className="price">${plan.price}</span>
                  <span className="meals-per-week">{plan.meals}</span>
                </div>
                <Button as={Link} to="/contact" variant="primary" size="medium">
                  Select Plan
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MealPlans;