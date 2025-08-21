import React, { useEffect, useState } from 'react';
import api from '../api/api';

const TrainDetails = ({ trainId }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoute = async () => {
      setLoading(true);
      const response = await api.getRoute(trainId);
      const data = await response.json();
      setDetails(data);
      setLoading(false);
    };
    fetchRoute();
  }, [trainId]);

  if (loading) return <p className="text-center mt-4">Loading train details...</p>;
  if (!details || !details.flag) return <p className="text-center mt-4 text-red-500">Failed to load train details.</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-bold mb-4">Route Details for {details.trainName} ({details.trainId})</h3>
      <p>Starts at: {details.startStation}</p>
      <p>Ends at: {details.destinationStation}</p>
      <p>Runs on: {details.runsOn}</p>
      <div className="mt-4 space-y-2">
        {details.stations.map((station, index) => (
          <div key={index} className="flex justify-between items-center border-b pb-2">
            <span className="font-semibold">{station.stationName.toUpperCase()}</span>
            <span>Arrival: {station.arrivalTime} | Departure: {station.departureTime}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainDetails;