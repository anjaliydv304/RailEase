import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import SearchTrains from './SearchTrains';
import MyBookings from './MyBookings';
import ChangePassword from './ChangePassword';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [trainDetails, setTrainDetails] = useState(null);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>
      <nav className="bg-gray-200 p-2 rounded-lg mb-4">
        <Link to="search" className="px-4 py-2 mr-2 bg-blue-500 text-white rounded-md">Search Trains</Link>
        <Link to="bookings" className="px-4 py-2 mr-2 bg-blue-500 text-white rounded-md">My Bookings</Link>
        <Link to="change-password" className="px-4 py-2 bg-blue-500 text-white rounded-md">Change Password</Link>
      </nav>

      <Routes>
        <Route path="search" element={<SearchTrains onSearch={setTrainDetails} />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="change-password" element={<ChangePassword />} />
      </Routes>
    </div>
  );
};

export default UserDashboard;