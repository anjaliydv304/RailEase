import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AllTrains from './AllTrains';
import AddTrain from './AddTrain';
import AllBookings from './AllBookings';

const AdminDashboard = () => (
  <div className="container mx-auto p-4">
    <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
    <nav className="bg-gray-200 p-2 rounded-lg mb-4 flex justify-center space-x-4">
      <Link to="/admin-dashboard/all-trains" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">All Trains</Link>
      <Link to="/admin-dashboard/add-train" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">Add New Train</Link>
      <Link to="/admin-dashboard/all-bookings" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">All Bookings</Link>
    </nav>
    <Routes>
      <Route path="all-trains" element={<AllTrains />} />
      <Route path="add-train" element={<AddTrain />} />
      <Route path="all-bookings" element={<AllBookings />} />
      <Route path="*" element={<p className="text-center text-gray-500">Select an option from the navigation bar.</p>} />
    </Routes>
  </div>
);

export default AdminDashboard;