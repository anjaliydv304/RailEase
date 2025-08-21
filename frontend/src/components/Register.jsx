import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

const Register = () => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    Email: '',
    contactno: '',
    Password: '',
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    // Check if contact number is valid
    if (!/^\d{10}$/.test(formData.contactno)) {
      setMessage('Contact number must be exactly 10 digits');
      return false;
    }

    // Check Email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email)) {
      setMessage('Please enter a valid Email address');
      return false;
    }

    // Check password length
    if (formData.Password.length < 5) {
      setMessage('Password must be at least 5 characters long');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Prepare data with proper types for database
    const submitData = {
      ...formData,
      contactno: parseInt(formData.contactno, 10), // Convert to number for BIGINT
    };
    
    // Log the data being sent
    console.log('Sending data:', submitData);
    console.log('API URL:', `${import.meta.env.VITE_API_BASE_URL}/register`);
    
    try {
      const response = await api.register(submitData);
      const data = await response.json();
      
      // Log the response
      console.log('Response:', data);
      
      if (data.created) {
        setMessage('Registration successful! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        // More detailed error handling
        if (data.error) {
          if (data.error.includes('duplicate key') || data.error.includes('already exists')) {
            if (data.error.includes('Email')) {
              setMessage('This Email is already registered. Please use a different Email.');
            } else if (data.error.includes('contact')) {
              setMessage('This contact number is already registered. Please use a different number.');
            } else {
              setMessage('An account with this information already exists.');
            }
          } else {
            setMessage(`Registration failed: ${data.error}`);
          }
        } else {
          setMessage(`Registration failed. Please try again.`);
        }
      }
    } catch (err) {
      console.error('Error:', err);
      setMessage(`Network error occurred: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldLabel = (key) => {
    const labels = {
      fname: 'First Name',
      lname: 'Last Name',
      Email: 'Email Address',
      contactno: 'Contact Number',
      Password: 'Password'
    };
    return labels[key] || key;
  };

  const getFieldType = (key) => {
    if (key === 'Password') return 'password';
    if (key === 'Email') return 'Email';
    if (key === 'contactno') return 'tel';
    return 'text';
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900">User Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {Object.keys(formData).map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700">
                {getFieldLabel(key)}
                {key === 'contactno' && <span className="text-xs text-gray-500 ml-1">(10 digits)</span>}
              </label>
              <input
                type={getFieldType(key)}
                name={key}
                value={formData[key]}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={isLoading}
                {...(key === 'contactno' && {
                  pattern: '[0-9]{10}',
                  maxLength: 10,
                  placeholder: '1234567890'
                })}
                {...(key === 'Email' && {
                  placeholder: 'example@Email.com'
                })}
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Registering...' : 'Register'}
          </button>
        </form>
        {message && (
          <p className={`text-center mt-4 text-sm ${
            message.includes('successful') ? 'text-green-600' : 'text-red-600'
          }`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;