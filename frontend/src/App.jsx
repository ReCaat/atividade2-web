import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Loja from './pages/Loja';
import Admin from './pages/Admin';
import Login from './pages/Login';

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAdmin');
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Loja />} />

        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />

        <Route 
          path="/admin" 
          element={
            isAuthenticated ? (
              <Admin onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;