import React, { useState } from 'react';
import api from '../api/api';
import TrainDetails from './TrainDetails';

const SearchTrains = () => {
  const [searchData, setSearchData] = useState({ departure: '', arrival: '', date: '' });
  const [trains, setTrains] = useState([]);
  const [message, setMessage] = useState('');
  const [selectedTrain, setSelectedTrain] = useState(null);

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('Searching for trains...');
    setSelectedTrain(null);
    try {
      const response = await api.getTrains(searchData);
      const data = await response.json();
      setTrains(data);
      if (data.length === 0) {
        setMessage('No trains found for this route and date.');
      } else {
        setMessage('');
      }
    } catch (err) {
      setMessage('An error occurred while fetching trains.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Search Trains</h2>
      <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="text" name="departure" value={searchData.departure} onChange={handleSearchChange} placeholder="Departure Station" className="p-2 border rounded" required />
          <input type="text" name="arrival" value={searchData.arrival} onChange={handleSearchChange} placeholder="Arrival Station" className="p-2 border rounded" required />
          <input type="date" name="date" value={searchData.date} onChange={handleSearchChange} className="p-2 border rounded" required />
        </div>
        <button type="submit" className="mt-4 w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Search</button>
      </form>
      {message && <p className="text-center my-4">{message}</p>}
      {trains.length > 0 && (
        <div className="space-y-4">
          {trains.map((train) => (
            <div key={train.trainid} className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-xl font-bold">{train.trainName} ({train.trainid})</h3>
              <p>Route: {train.departure.toUpperCase()} to {train.arrival.toUpperCase()}</p>
              <p>Departure: {train.departureTime} on {train.departureDate}</p>
              <p>Arrival: {train.arrivalTime} on {train.arrivalDate}</p>
              <p>Duration: {train.durationHours}h {train.durationMinutes}m</p>
              <p>Price: ₹{train.price}</p>
              <p>Remaining Seats: {train.remainingSeats}</p>
              <p>Runs On: {train.runsOn}</p>
              <div className="mt-2 space-x-2">
                <button onClick={() => setSelectedTrain(train)} className="bg-green-500 text-white p-2 rounded text-sm">View Route</button>
                {train.remainingSeats > 0 && (
                    <Link to="/book-ticket" state={{ train }} className="bg-blue-500 text-white p-2 rounded text-sm">Book Ticket</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {selectedTrain && <TrainDetails trainId={selectedTrain.trainid} />}
    </div>
  );
};

export default SearchTrains;