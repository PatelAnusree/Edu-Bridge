import React from 'react';
import { FiBook, FiUsers, FiTrendingUp, FiAward, FiMessageSquare, FiCalendar } from 'react-icons/fi';
import '../../styles/sections/features.css';

const FeaturesSection = () => {
  const features = [
    {
      icon: <FiBook />,
      title: 'Personalized Learning',
      description: 'Quiz-driven level detection for customized learning paths'
    },
    {
      icon: <FiUsers />,
      title: 'Smart Matching',
      description: 'Intelligent algorithm connects you with the perfect mentor'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Progress Tracking',
      description: 'Real-time analytics and performance insights'
    },
    {
      icon: <FiAward />,
      title: 'Gamification',
      description: 'Earn badges, maintain streaks, and unlock achievements'
    },
    {
      icon: <FiMessageSquare />,
      title: 'Real-time Messaging',
      description: 'Instant communication with mentors and peers'
    },
    {
      icon: <FiCalendar />,
      title: 'Flexible Scheduling',
      description: 'Book sessions at times that work best for you'
    },
  ];

  return (
    <section id="features" className="features-section">
      <div className="container">
        <h2 className="section-title">Key Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
