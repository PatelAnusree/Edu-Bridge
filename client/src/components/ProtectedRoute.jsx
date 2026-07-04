import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, authInitialized } = useAuth();

  // isAuthenticated is true as soon as a token is found in localStorage,
  // so we never redirect away just because the /auth/me call hasn't finished.
  // We only show a spinner in the rare case where we're still waiting for the
  // user profile AND we don't yet know if auth is valid.
  if (!authInitialized && !isAuthenticated) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        color: 'var(--text-light)',
      }}>
        <div className="spinner" />
        <p style={{ marginTop: '1rem' }}>Loading...</p>
      </div>
    );
  }

  // Not logged in at all
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but user profile still loading — render children optimistically.
  // The role check below is skipped until user is available.
  if (!user) {
    return children;
  }

  // Wrong role — redirect to the correct dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboardMap = {
      student: '/dashboard/student',
      mentor: '/dashboard/mentor',
      admin: '/dashboard/admin',
    };
    return <Navigate to={dashboardMap[user.role] || '/'} replace />;
  }

  return children;
};

export default ProtectedRoute;
