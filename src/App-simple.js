import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LayoutSimple from './components/Layout-simple';
import Dashboard from './pages/Dashboard';
import Bots from './pages/Bots';
import Groups from './pages/Groups';
import Messages from './pages/Messages';
import Sessions from './pages/Sessions';
import GroupCheck from './pages/GroupCheck';

function AppSimple() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={
          <LayoutSimple>
            <Dashboard />
          </LayoutSimple>
        } />
        <Route path="/bots" element={
          <LayoutSimple>
            <Bots />
          </LayoutSimple>
        } />
        <Route path="/groups" element={
          <LayoutSimple>
            <Groups />
          </LayoutSimple>
        } />
        <Route path="/messages" element={
          <LayoutSimple>
            <Messages />
          </LayoutSimple>
        } />
        <Route path="/sessions" element={
          <LayoutSimple>
            <Sessions />
          </LayoutSimple>
        } />
        <Route path="/group-check" element={
          <LayoutSimple>
            <GroupCheck />
          </LayoutSimple>
        } />
      </Routes>
    </Router>
  );
}

export default AppSimple;
