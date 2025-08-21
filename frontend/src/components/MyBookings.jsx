import React, { useState, useEffect, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  const fetchBookings = async () => {
    setLoading(true);
    setMessage('');
    try {
      const response = await api.getBookings(user.userId);
      const data = await response.json();
      setBookings(data);
      setLoading(false);
      if (data.length === 0) {
        setMessage('You have no bookings yet.');
      }
    } catch (err) {
      setMessage('Failed to fetch bookings.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user.userId]);

  const handleDelete = async (ticketId) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      const response = await api.deleteTicket(ticketId);
      const data = await response.json();
      if (data.created) {
        setMessage('Ticket deleted successfully!');
        fetchBookings();
      } else {
        setMessage('Failed to delete ticket.');
      }
    }
  };

  if (loading) return <p className="text-center mt-4">Loading your bookings...</p>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      {message && <p className="text-center my-4">{message}</p>}
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.ticketId} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-bold">{booking.trainName} ({booking.trainId})</h3>
            <p>From: {booking.departureStation.toUpperCase()} to {booking.arrivalStation.toUpperCase()}</p>
            <p>Date: {booking.departureDate}</p>
            <p>Departure Time: {booking.departureTime}</p>
            <p>Passengers: {booking.noOfPassengers}</p>
            <button onClick={() => handleDelete(booking.ticketId)} className="mt-2 bg-red-500 text-white p-2 rounded hover:bg-red-600">Cancel Ticket</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;