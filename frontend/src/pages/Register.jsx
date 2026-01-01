import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: ''
  });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match");
      return;
    }
    
    const result = await register(formData);
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 page-transition">
      <div className="max-w-md w-full space-y-8 animate-slide-up">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Create a new account</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input name="full_name" type="text" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 rounded-t-md focus:ring-primary focus:border-primary sm:text-sm" placeholder="Full Name" onChange={handleChange} />
            </div>
            <div>
              <input name="email" type="email" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 focus:ring-primary focus:border-primary sm:text-sm" placeholder="Email address" onChange={handleChange} />
            </div>
            <div>
              <input name="phone" type="text" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 focus:ring-primary focus:border-primary sm:text-sm" placeholder="Phone Number" onChange={handleChange} />
            </div>
            <div>
              <input name="password" type="password" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 focus:ring-primary focus:border-primary sm:text-sm" placeholder="Password" onChange={handleChange} />
            </div>
            <div>
              <input name="confirm_password" type="password" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 rounded-b-md focus:ring-primary focus:border-primary sm:text-sm" placeholder="Confirm Password" onChange={handleChange} />
            </div>
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-red-700">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
