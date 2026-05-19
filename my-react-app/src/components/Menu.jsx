import React, { useState } from 'react';
import Header from '../components/Header';
import './Menu.css';

// Dummy data for menu items
const menuItems = [
  { id: 1, name: 'Gen-10 Compute Node', category: 'CPU', image: 'https://images.unsplash.com/photo-1593642532781-03e5cb29b882?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80', description: 'Dual AMD EPYC processors with 512GB ECC RAM.' },
  { id: 2, name: 'High-Mem VDS', category: 'Cloud', image: 'https://images.unsplash.com/photo-1518770660439-4636190af036?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80', description: 'Virtually dedicated servers with dedicated memory channels.' },
  { id: 3, name: 'AI Workstation X1', category: 'GPU', image: 'https://images.unsplash.com/photo-1614624532983-4ce0330798e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80', description: 'Quad RTX 6000 configuration for neural network training.' },
  { id: 4, name: 'Flash Array S3', category: 'Storage', image: 'https://images.unsplash.com/photo-1587407622272-3567f474018b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80', description: 'All-flash SAN storage with 100Gbps network interconnects.' },
  { id: 5, name: 'HPC Cluster', category: 'Clusters', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80', description: 'InfiniBand connected nodes for high-performance computing.' },
  { id: 6, name: 'Firewall Hardware', category: 'Network', image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=200&q=80', description: 'Enterprise hardware firewalls with deep packet inspection.' },
];

const Menu = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(menuItems.map(item => item.category))];

  const filteredItems = filter === 'All' ? menuItems : menuItems.map(item => item.category === filter);

  return (
    <div className="menu-page section-padding">
      <div className="container">
        <Header title="Enterprise Configurations" subtitle="Standardized server builds for high availability" />

        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-button ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-items-grid">
          {menuItems.filter(item => filter === 'All' || item.category === filter).map(item => (
            <div className="menu-item-card" key={item.id}>
              <img src={item.image} alt={item.name} className="menu-item-image" />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;