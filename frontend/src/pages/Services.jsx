import React from 'react'
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Services = () => {
  const [services, setServices] = useState([]);
  const { user, API_URL } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await axios.get(`${API_URL}/services.php`);
    setServices(res.data);
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await axios.post(`${API_URL}/bookings.php`, {
        service_id: selectedService.id,
        booking_date: bookingDate,
        booking_time: bookingTime
      }, { withCredentials: true });

      if (res.data.success) {
        setMessage('Booking successful!');
        setSelectedService(null);
      } else {
        setMessage('Booking failed: ' + res.data.message);
      }
    } catch (err) {
      setMessage('Error booking service');
    }
  };

  // Group services by category
  const categories = [...new Set(services.map(s => s.category))];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 page-transition">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 animate-slide-up">Our Services</h1>

      {message && <div className="mb-4 p-4 bg-green-100 text-green-700 rounded animate-fade-in">{message}</div>}

      {categories.map((category, index) => (
        <div key={category} className="mb-12 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-2">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.filter(s => s.category === category).map(service => (
              <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition transform hover:-translate-y-1 duration-300 flex flex-col h-full">
                {service.image_url && (
                  <img src={service.image_url} alt={service.name} className="w-full h-48 object-cover" />
                )}
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                  <p className="text-gray-600 mt-2 text-sm flex-grow">{service.description}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{service.duration}</span>
                    <span className="text-primary font-bold text-lg">${service.price}</span>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <Link
                      to={`/services/${service.id}`}
                      className="flex-1 bg-gray-200 text-gray-800 py-2 rounded text-center hover:bg-gray-300 transition"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => setSelectedService(service)}
                      className="flex-1 bg-primary text-white py-2 rounded hover:bg-red-700 transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Book {selectedService.name}</h3>
            <form onSubmit={handleBook}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <input type="date" required value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Time</label>
                <input type="time" required value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
              </div>
              <div className="flex justify-end space-x-3">
                <button type="button" onClick={() => setSelectedService(null)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded">Cancel</button>
                <button type="submit" className="bg-primary text-white px-4 py-2 rounded">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
