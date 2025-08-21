import React, { useState, useEffect } from 'react';
import api from '../api/api';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAllBookings = async () => {
    setLoading(true);
    setMessage('');
    try {
      const response = await api.getAllBookings();
      const data = await response.json();
      if (data.allBookingsData) {
        setBookings(data.allBookingsData);
        if (data.allBookingsData.length === 0) {
          setMessage('No bookings found in the database.');
        }
      } else {
        setMessage('Failed to fetch bookings.');
      }
    } catch (err) {
      setMessage('An error occurred while fetching bookings.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllBookings();
  }, []);

  if (loading) return <p className="text-center mt-4">Loading all bookings...</p>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Bookings</h2>
      {message && <p className="text-center my-4">{message}</p>}
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.ticketid} className="bg-white p-4 rounded-lg shadow-md">
            <p>Ticket ID: <span className="font-semibold">{booking.ticketid}</span></p>
            <p>Train ID: {booking.trainid}</p>
            <p>User ID: {booking.userid}</p>
            <p>Route: {booking.sourcestation.toUpperCase()} to {booking.destinationstation.toUpperCase()}</p>
            <p>Passengers: {booking.noofpassenger}</p>
            <p>Price: ₹{booking.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllBookings;