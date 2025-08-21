import React, { useState, useEffect } from 'react';
import api from '../api/api';

const AllTrains = () => {
  const [trains, setTrains] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTrains = async () => {
    setLoading(true);
    setMessage('');
    try {
      const response = await api.getAllTrains();
      const data = await response.json();
      if (data.allTrainsData) {
        setTrains(data.allTrainsData);
        if (data.allTrainsData.length === 0) {
          setMessage('No trains found in the database.');
        }
      } else {
        setMessage('Failed to fetch trains.');
      }
    } catch (err) {
      setMessage('An error occurred while fetching trains.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTrains();
  }, []);

  const handleDelete = async (trainId) => {
    if (window.confirm('Are you sure you want to delete this train? This will delete all associated routes and tickets.')) {
      const response = await api.deleteTrain(trainId);
      const data = await response.json();
      if (data.created) {
        setMessage('Train deleted successfully!');
        fetchTrains(); // Refresh the list
      } else {
        setMessage('Failed to delete train.');
      }
    }
  };

  if (loading) return <p className="text-center mt-4">Loading all trains...</p>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Trains</h2>
      {message && <p className="text-center my-4">{message}</p>}
      <div className="space-y-4">
        {trains.map((train) => (
          <div key={train.trainid} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-bold">{train.trainname} ({train.trainid})</h3>
            <p>Runs On: {train.runson}</p>
            <p>Total Seats: {train.totalseats}</p>
            <p>Start Time: {train.starttime}</p>
            <button onClick={() => handleDelete(train.trainid)} className="mt-2 bg-red-500 text-white p-2 rounded hover:bg-red-600">Delete Train</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTrains;