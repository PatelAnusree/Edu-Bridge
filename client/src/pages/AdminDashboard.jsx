import React from 'react';
import { useAuth } from '../hooks/useAuth';
import '../styles/dashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="container">
        <h1>Admin Dashboard</h1>
        
        <div className="dashboard-grid">
          <div className="widget card">
            <h3>Total Users</h3>
            <p>0 users</p>
          </div>
          
          <div className="widget card">
            <h3>Pending Approvals</h3>
            <p>0 mentor applications</p>
          </div>
          
          <div className="widget card">
            <h3>Active Sessions</h3>
            <p>0 sessions</p>
          </div>
          
          <div className="widget card">
            <h3>Quiz Statistics</h3>
            <p>0 quizzes taken</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
