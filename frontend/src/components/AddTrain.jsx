import React, { useState } from 'react';
import api from '../api/api';

const AddTrain = () => {
  const [trainData, setTrainData] = useState({
    trainName: '',
    runson: 'monday',
    totalseats: '',
    starttime: '',
    routes: [{ station: '', timeFromStart: '' }],
  });
  const [message, setMessage] = useState('');

  const handleTrainChange = (e) => {
    const { name, value } = e.target;
    setTrainData(prev => ({ ...prev, [name]: value }));
  };

  const handleRouteChange = (index, e) => {
    const { name, value } = e.target;
    const newRoutes = [...trainData.routes];
    newRoutes[index][name] = value;
    setTrainData(prev => ({ ...prev, routes: newRoutes }));
  };

  const addRoute = () => {
    setTrainData(prev => ({
      ...prev,
      routes: [...prev.routes, { station: '', timeFromStart: '' }],
    }));
  };

  const removeRoute = (index) => {
    const newRoutes = trainData.routes.filter((_, i) => i !== index);
    setTrainData(prev => ({ ...prev, routes: newRoutes }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await api.addTrain(trainData);
      const data = await response.json();
      if (data.success) {
        setMessage('Train added successfully!');
        setTrainData({ trainName: '', runson: 'monday', totalseats: '', starttime: '', routes: [{ station: '', timeFromStart: '' }] });
      } else {
        setMessage('Failed to add train. Please check the data.');
      }
    } catch (err) {
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Add New Train</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="trainName" value={trainData.trainName} onChange={handleTrainChange} placeholder="Train Name" className="p-2 border rounded" required />
          <select name="runson" value={trainData.runson} onChange={handleTrainChange} className="p-2 border rounded">
            {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map(day => (
              <option key={day} value={day}>{day.charAt(0).toUpperCase() + day.slice(1)}</option>
            ))}
          </select>
          <input type="number" name="totalseats" value={trainData.totalseats} onChange={handleTrainChange} placeholder="Total Seats" className="p-2 border rounded" required />
          <input type="time" name="starttime" value={trainData.starttime} onChange={handleTrainChange} className="p-2 border rounded" required />
        </div>
        <h3 className="text-xl font-bold mt-6">Routes</h3>
        {trainData.routes.map((route, index) => (
          <div key={index} className="flex gap-4 items-center">
            <input type="text" name="station" value={route.station} onChange={(e) => handleRouteChange(index, e)} placeholder="Station Name" className="p-2 border rounded w-full" required />
            <input type="number" name="timeFromStart" value={route.timeFromStart} onChange={(e) => handleRouteChange(index, e)} placeholder="Time from Start (min)" className="p-2 border rounded w-full" required />
            {trainData.routes.length > 1 && (
              <button type="button" onClick={() => removeRoute(index)} className="bg-red-500 text-white p-2 rounded-md">Remove</button>
            )}
          </div>
        ))}
        <button type="button" onClick={addRoute} className="bg-gray-500 text-white p-2 rounded-md mt-4">Add Route</button>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded mt-4">Add Train</button>
      </form>
      {message && <p className="text-center mt-4">{message}</p>}
    </div>
  );
};

export default AddTrain;