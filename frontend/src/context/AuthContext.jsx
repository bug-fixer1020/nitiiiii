import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Adjust this base URL to match your XAMPP setup or PHP server
  // If running via "php -S localhost:8000 -t backend", use http://localhost:8000
  // If in XAMPP htdocs/BeenBeauty, use http://localhost/BeenBeauty/backend
  const API_URL = 'http://localhost:8000'; 

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      // We need to send credentials (cookies) with the request
      const res = await axios.get(`${API_URL}/check_auth.php`, { withCredentials: true });
      if (res.data.authenticated) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Auth check failed", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await axios.post(`${API_URL}/login.php`, { email, password }, { withCredentials: true });
    if (res.data.success) {
      setUser(res.data.user);
      return { success: true };
    }
    return { success: false, message: res.data.message };
  };

  const register = async (userData) => {
    const res = await axios.post(`${API_URL}/register.php`, userData, { withCredentials: true });
    return res.data;
  };

  const logout = async () => {
    await axios.get(`${API_URL}/logout.php`, { withCredentials: true });
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading, API_URL }}>
      {children}
    </AuthContext.Provider>
  );
};
