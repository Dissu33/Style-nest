import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Services from './components/Services';
import Professionals from './components/Professionals';
import Bookings from './components/Bookings';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

import { AnimatePresence, motion } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <SmoothScroll>
        <div className="App">
          <Navbar
            isAuthenticated={isAuthenticated}
            user={user}
            setIsAuthenticated={setIsAuthenticated}
            setUser={setUser}
          />

          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <PageWrapper>
                  <Home isAuthenticated={isAuthenticated} />
                </PageWrapper>
              } />
              <Route path="/services" element={
                <PageWrapper>
                  <Services />
                </PageWrapper>
              } />
              <Route path="/professionals" element={
                <PageWrapper>
                  <Professionals />
                </PageWrapper>
              } />
              <Route
                path="/bookings"
                element={
                  <PageWrapper>
                    <Bookings
                      isAuthenticated={isAuthenticated}
                      user={user}
                    />
                  </PageWrapper>
                }
              />
              <Route
                path="/login"
                element={
                  <PageWrapper>
                    <Login
                      onLogin={handleLogin}
                      isAuthenticated={isAuthenticated}
                    />
                  </PageWrapper>
                }
              />
              <Route
                path="/register"
                element={
                  <PageWrapper>
                    <Register
                      onLogin={handleLogin}
                      isAuthenticated={isAuthenticated}
                    />
                  </PageWrapper>
                }
              />
            </Routes>
          </AnimatePresence>
        </div>
      </SmoothScroll>
    </Router>
  );
}

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);


export default App;