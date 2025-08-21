import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
    <h1 className="text-4xl font-bold mb-6 text-gray-800">Welcome to IRCTC Clone</h1>
    <p className="text-lg text-gray-600 mb-8 text-center">Your one-stop solution for booking train tickets. Whether you're a user or an admin, we've got you covered.</p>
    <div className="flex space-x-4">
      <Link to="/login" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors">User Login</Link>
      <Link to="/admin" className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors">Admin Login</Link>
    </div>
  </div>
);

export default Home;