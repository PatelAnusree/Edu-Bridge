import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/sections/hero.css';

const HeroSection = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-background"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Connect with Expert Mentors, <span>Transform Your Learning</span>
          </h1>
          <p className="hero-subtitle">
            EduBridge connects students with verified mentors through intelligent matching,
            personalized learning paths, and real-time collaboration.
          </p>
          <div className="hero-buttons">
            <Link to="/register/student" className="btn btn-primary">
              Register as Student
            </Link>
            <Link to="/register/mentor" className="btn btn-outline">
              Register as Mentor
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-graphic">
            <div className="graphic-circle circle-1" style={{ backgroundImage: 'url("https://as2.ftcdn.net/jpg/04/65/97/09/1000_F_465970966_34FiHBqxg7kYwnnFV7FiNXRdfekTSIwn.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="graphic-circle circle-2" style={{ backgroundImage: 'url("https://media.istockphoto.com/id/1392743559/photo/proud-girl-with-winner-trophy-and-medal-with-cheerfully-students-applauding-for-success-of.jpg?s=612x612&w=0&k=20&c=tgRp73NPbOpownjJKUzqXAp9zolRcxlnegdfUdPgAhw=")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="graphic-circle circle-3" style={{ backgroundImage: 'url("https://static-bestcolleges.tosshub.com/2025/News/9WIIMMju9VwjqCsixHj9Fr6YFdPLp1cUa4lfLQkz.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
