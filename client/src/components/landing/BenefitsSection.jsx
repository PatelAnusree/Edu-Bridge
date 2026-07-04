import React from 'react';
import '../../styles/sections/benefits.css';

const BenefitsSection = () => {
  return (
    <section className="benefits-section">
      <div className="container">
        <h2 className="section-title">Student & Mentor Benefits</h2>
        
        <div className="benefits-grid">
          <div className="benefit-column">
            <h3>For Students</h3>
            <ul className="benefits-list">
              <li>✓ Access to verified expert mentors</li>
              <li>✓ Personalized learning paths</li>
              <li>✓ Real-time progress tracking</li>
              <li>✓ Flexible session scheduling</li>
              <li>✓ Gamified learning experience</li>
              <li>✓ Peer collaboration opportunities</li>
              <li>✓ Certificate of achievement</li>
              <li>✓ 24/7 student support</li>
            </ul>
          </div>

          <div className="benefit-column">
            <h3>For Mentors</h3>
            <ul className="benefits-list">
              <li>✓ Reach students globally</li>
              <li>✓ Flexible mentoring schedule</li>
              <li>✓ Fair compensation model</li>
              <li>✓ Admin-verified status</li>
              <li>✓ Student review ratings</li>
              <li>✓ Learning resources library</li>
              <li>✓ Professional networking</li>
              <li>✓ Impact tracking & analytics</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
