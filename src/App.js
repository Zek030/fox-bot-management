import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Bots from './pages/Bots';
import Groups from './pages/Groups';
import Messages from './pages/Messages';
import Sessions from './pages/Sessions';
import GroupCheck from './pages/GroupCheck';

function AppContent() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {!isAuthenticated ? (
          <Route path="*" element={<Login />} />
        ) : (
          <>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={
              <Layout>
                <Dashboard />
              </Layout>
            } />
            <Route path="/bots" element={
              <Layout>
                <Bots />
              </Layout>
            } />
            <Route path="/groups" element={
              <Layout>
                <Groups />
              </Layout>
            } />
            <Route path="/messages" element={
              <Layout>
                <Messages />
              </Layout>
            } />
            <Route path="/sessions" element={
              <Layout>
                <Sessions />
              </Layout>
            } />
            <Route path="/group-check" element={
              <Layout>
                <GroupCheck />
              </Layout>
            } />
          </>
        )}
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
