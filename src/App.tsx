import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Pages
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Roleta from './pages/Roleta';
import TitlePage from './pages/TitlePage';
import ChatIA from './pages/ChatIA';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

// Components
import Navbar from './components/layout/Navbar';
import LoadingScreen from './components/ui/LoadingScreen';

// Utils
import { AuthProvider, useAuth } from './contexts/AuthContext';

function AppContent() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user && !user.onboardingCompleted) {
      setShowOnboarding(true);
    }
  }, [isAuthenticated, user]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
          
          {/* Protected Routes */}
          {isAuthenticated ? (
            <>
              <Route path="/" element={
                showOnboarding ? <Onboarding onComplete={() => setShowOnboarding(false)} /> : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Navbar />
                    <Home />
                  </motion.div>
                )
              } />
              <Route path="/roleta" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Navbar />
                  <Roleta />
                </motion.div>
              } />
              <Route path="/titulo/:id" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Navbar />
                  <TitlePage />
                </motion.div>
              } />
              <Route path="/chat-ia" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Navbar />
                  <ChatIA />
                </motion.div>
              } />
              <Route path="/feed" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Navbar />
                  <Feed />
                </motion.div>
              } />
              <Route path="/perfil/:id" element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Navbar />
                  <Profile />
                </motion.div>
              } />
              {user?.isAdmin && (
                <Route path="/admin/*" element={
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Navbar />
                    <Admin />
                  </motion.div>
                } />
              )}
            </>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;