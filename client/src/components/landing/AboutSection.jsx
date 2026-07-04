import React from 'react';
import '../../styles/sections/about.css';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About EduBridge</h2>
        <div className="about-grid">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>
              To democratize quality education by connecting passionate mentors with eager learners,
              making personalized education accessible to everyone, regardless of location or background.
            </p>
          </div>
          <div className="about-card">
            <h3>Why Choose Us?</h3>
            <p>
              With intelligent matching algorithms, verified mentors, real-time collaboration tools,
              and comprehensive progress tracking, EduBridge ensures every learner gets the right guidance.
            </p>
          </div>
          <div className="about-card">
            <h3>Our Values</h3>
            <p>
              We believe in transparency, quality, accessibility, and the transformative power of education.
              Every member of our community is valued and supported in their learning journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
