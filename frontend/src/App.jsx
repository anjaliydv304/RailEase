import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import ChangePassword from './components/ChangePassword';
import AdminLogin from './components/AdminLogin';

const PrivateRoute = ({ children, role }) => {
  const { user, admin } = useContext(AuthContext);
  if (role === 'user' && !user) {
    return <Navigate to="/login" />;
  }
  if (role === 'admin' && !admin) {
    return <Navigate to="/admin" />;
  }
  return children;
};

const Navigation = () => {
  const { user, admin, logout } = useContext(AuthContext);
  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">IRCTC Clone</Link>
      <div>
        {user ? (
          <>
            <Link to="/user-dashboard" className="mr-4">My Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : admin ? (
          <>
            <Link to="/admin-dashboard" className="mr-4">Admin Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="mr-4">Login</Link>
            <Link to="/register" className="mr-4">Register</Link>
            <Link to="/admin" className="mr-4">Admin Login</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const App = () => (
  <AuthProvider>
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/user-dashboard/*"
          element={
            <PrivateRoute role="user">
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin-dashboard/*"
          element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  </AuthProvider>
);

export default App;