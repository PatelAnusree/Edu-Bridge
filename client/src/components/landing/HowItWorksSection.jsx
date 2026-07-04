import React from 'react';
import '../../styles/sections/how-it-works.css';

const HowItWorksSection = () => {
  const steps = [
    {
      number: '1',
      title: 'Register',
      description: 'Create your account as a student or mentor'
    },
    {
      number: '2',
      title: 'Take Quiz',
      description: 'Complete quizzes to determine your knowledge level'
    },
    {
      number: '3',
      title: 'Get Matched',
      description: 'Our algorithm finds the perfect mentor match for you'
    },
    {
      number: '4',
      title: 'Start Learning',
      description: 'Book sessions and begin your personalized learning journey'
    },
    {
      number: '5',
      title: 'Track Progress',
      description: 'Monitor your learning with detailed analytics and insights'
    },
    {
      number: '6',
      title: 'Earn Certificates',
      description: 'Receive verified certificates upon course completion'
    },
  ];

  return (
    <section id="how-it-works" className="how-it-works-section">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
