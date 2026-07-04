import React from 'react';
import { useAuth } from '../hooks/useAuth';
import '../styles/dashboard.css';

const MentorDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="container">
        <h1>Welcome, {user?.fullName}!</h1>
        <p>Mentor Dashboard</p>
        
        <div className="dashboard-grid">
          <div className="widget card">
            <h3>Application Status</h3>
            <p>Your application is under review</p>
          </div>
          
          <div className="widget card">
            <h3>Assigned Students</h3>
            <p>0 students</p>
          </div>
          
          <div className="widget card">
            <h3>Upcoming Sessions</h3>
            <p>No sessions scheduled</p>
          </div>
          
          <div className="widget card">
            <h3>Ratings</h3>
            <p>No ratings yet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;
