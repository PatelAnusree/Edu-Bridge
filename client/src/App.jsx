import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './layouts/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import StudentRegisterPage from './pages/StudentRegisterPage';
import MentorRegisterPage from './pages/MentorRegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import MentorDashboard from './pages/MentorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import QuizPage, { QuizLobby } from './pages/QuizPage';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/global.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes — with navbar/footer layout */}
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/login" element={<Layout><LoginPage /></Layout>} />
          <Route path="/register/student" element={<Layout><StudentRegisterPage /></Layout>} />
          <Route path="/register/mentor" element={<Layout><MentorRegisterPage /></Layout>} />

          {/* Student dashboard — full-screen with its own sidebar, no layout wrapper */}
          <Route
            path="/dashboard/student"
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* Quiz routes — protected, with navbar/footer */}
          <Route
            path="/quiz"
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout><QuizLobby /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:quizId"
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout><QuizPage /></Layout>
              </ProtectedRoute>
            }
          />

          {/* Mentor & admin dashboards */}
          <Route
            path="/dashboard/mentor"
            element={
              <ProtectedRoute allowedRoles={['mentor']}>
                <MentorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
