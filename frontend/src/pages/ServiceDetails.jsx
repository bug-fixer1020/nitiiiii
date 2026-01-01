import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, API_URL } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Booking State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [message, setMessage] = useState('');

  // Review State
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [reviewMessage, setReviewMessage] = useState('');

  useEffect(() => {
    fetchServiceDetails();
    fetchReviews();
  }, [id]);

  const fetchServiceDetails = async () => {
    try {
      const res = await axios.get(`${API_URL}/services.php?id=${id}`);
      setService(res.data);
    } catch (err) {
      console.error("Error fetching service", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${API_URL}/reviews.php?service_id=${id}`);
      setReviews(res.data);
    } catch (err) {
      console.error("Error fetching reviews", err);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      const res = await axios.post(`${API_URL}/bookings.php`, {
        service_id: id,
        booking_date: bookingDate,
        booking_time: bookingTime
      }, { withCredentials: true });
      
      if (res.data.success) {
        setMessage('Booking successful!');
        setBookingDate('');
        setBookingTime('');
      } else {
        setMessage('Booking failed: ' + res.data.message);
      }
    } catch (err) {
      setMessage('Error booking service');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await axios.post(`${API_URL}/reviews.php`, {
        service_id: id,
        rating: newReview.rating,
        comment: newReview.comment
      }, { withCredentials: true });

      if (res.data.success) {
        setReviewMessage('Review submitted successfully!');
        setNewReview({ rating: 5, comment: '' });
        fetchReviews();
      } else {
        setReviewMessage('Failed to submit review: ' + res.data.message);
      }
    } catch (err) {
      setReviewMessage('Error submitting review');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!service) return <div className="p-8 text-center">Service not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 page-transition">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden animate-slide-up">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img src={service.image_url || 'https://via.placeholder.com/600x400'} alt={service.name} className="w-full h-full object-cover" />
          </div>
          <div className="md:w-1/2 p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{service.name}</h1>
            <p className="text-sm text-gray-500 mb-2 uppercase tracking-wide">{service.category}</p>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-primary mr-4">${service.price}</span>
              <span className="text-gray-600 bg-gray-100 px-3 py-1 rounded-full text-sm">{service.duration}</span>
            </div>
            <p className="text-gray-700 mb-8">{service.description}</p>
            
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4">Book Appointment</h3>
              {message && <div className={`mb-4 p-3 rounded ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{message}</div>}
              <form onSubmit={handleBook} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <input type="date" required value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary p-2 border" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Time</label>
                    <input type="time" required value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary p-2 border" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-3 rounded-md font-bold hover:bg-red-700 transition">Confirm Booking</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
        {/* Reviews List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
          {!Array.isArray(reviews) || reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-4 rounded-lg shadow border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-gray-900">{review.full_name}</span>
                    <span className="text-xs text-gray-500">{new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Review Form */}
        <div className="bg-gray-50 p-6 rounded-lg h-fit">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Write a Review</h3>
          {reviewMessage && <div className={`mb-4 p-2 rounded text-sm ${reviewMessage.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{reviewMessage}</div>}
          
          {user ? (
            <form onSubmit={handleReviewSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className={`text-2xl focus:outline-none ${star <= newReview.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                <textarea
                  required
                  rows="4"
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-primary focus:border-primary"
                  placeholder="Share your experience..."
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-secondary text-primary font-bold py-2 rounded border border-primary hover:bg-primary hover:text-white transition">Submit Review</button>
            </form>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">Please login to write a review.</p>
              <button onClick={() => navigate('/login')} className="bg-primary text-white px-6 py-2 rounded hover:bg-red-700">Login</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
