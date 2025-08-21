const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = {
  register: (userData) => fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  }),

  login: (credentials) => fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  }),

  adminLogin: (credentials) => fetch(`${API_BASE_URL}/adminLogin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  }),

  changePassword: (data) => fetch(`${API_BASE_URL}/changePasswords`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),

  getTrains: (searchData) => fetch(`${API_BASE_URL}/getTrains`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(searchData),
  }),

  getRoute: (trainId) => fetch(`${API_BASE_URL}/getRoute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tID: trainId }),
  }),

  bookTicket: (bookingData) => fetch(`${API_BASE_URL}/bookTicket`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookingData),
  }),

  getBookings: (userId) => fetch(`${API_BASE_URL}/getBookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: userId }),
  }),

  deleteTicket: (ticketId) => fetch(`${API_BASE_URL}/deleteTicket`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ticketId }),
  }),

  getAllTrains: () => fetch(`${API_BASE_URL}/allTrains`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  }),

  addTrain: (trainData) => fetch(`${API_BASE_URL}/addTrain`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(trainData),
  }),

  deleteTrain: (trainId) => fetch(`${API_BASE_URL}/deleteTrain`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trainId }),
  }),

  getAllBookings: () => fetch(`${API_BASE_URL}/allBookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  }),
};

export default api;