import React, { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

const BookTicket = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { train } = state;
  const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'M' }]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePassengerChange = (index, e) => {
    const { name, value } = e.target;
    const newPassengers = [...passengers];
    newPassengers[index][name] = value;
    setPassengers(newPassengers);
  };

  const addPassenger = () => {
    setPassengers(prev => [...prev, { name: '', age: '', gender: 'M' }]);
  };

  const removePassenger = (index) => {
    const newPassengers = passengers.filter((_, i) => i !== index);
    setPassengers(newPassengers);
  };

  const handleBookTicket = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const bookingData = {
      userId: user.userId,
      routeId: train.routeId,
      trainId: train.trainid,
      sourceStation: train.departure,
      destinationStation: train.arrival,
      price: train.price,
      Email: 'user@example.com', // Replace with dynamic user Email
      contactno: 9876543210, // Replace with dynamic user contact no
      passengers,
    };

    try {
      const response = await api.bookTicket(bookingData);
      const data = await response.json();
      if (data.created) {
        setMessage('Ticket booked successfully!');
        setTimeout(() => navigate('/user-dashboard/bookings'), 2000);
      } else {
        setMessage('Failed to book ticket. Please try again.');
      }
    } catch (err) {
      setMessage('An error occurred. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Book Ticket for {train.trainName}</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p>From: {train.departure.toUpperCase()}</p>
        <p>To: {train.arrival.toUpperCase()}</p>
        <p>Price: ₹{train.price}</p>
        <p>Total Seats Available: {train.remainingSeats}</p>
      </div>
      <form onSubmit={handleBookTicket} className="mt-6 space-y-4">
        {passengers.map((p, index) => (
          <div key={index} className="bg-gray-100 p-4 rounded-lg flex flex-col md:flex-row gap-4">
            <h3 className="text-lg font-semibold">Passenger {index + 1}</h3>
            <input type="text" name="name" value={p.name} onChange={(e) => handlePassengerChange(index, e)} placeholder="Name" className="p-2 border rounded w-full" required />
            <input type="number" name="age" value={p.age} onChange={(e) => handlePassengerChange(index, e)} placeholder="Age" className="p-2 border rounded w-full" required />
            <select name="gender" value={p.gender} onChange={(e) => handlePassengerChange(index, e)} className="p-2 border rounded w-full">
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>
            {passengers.length > 1 && (
              <button type="button" onClick={() => removePassenger(index)} className="bg-red-500 text-white p-2 rounded-md">Remove</button>
            )}
          </div>
        ))}
        <button type="button" onClick={addPassenger} className="bg-gray-500 text-white p-2 rounded-md mt-4">Add Passenger</button>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-4" disabled={loading}>
          {loading ? 'Booking...' : 'Confirm Booking'}
        </button>
      </form>
      {message && <p className="text-center mt-4">{message}</p>}
    </div>
  );
};

export default BookTicket;