import axios from 'axios';

/**
 * Pre-configured Axios instance for communicating with the Task Manager API.
 * Automatically attaches JWT token from localStorage to every request.
 */
const axiosClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL || 'https://tms-backend-trnk.onrender.com'}/api/tasks`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor — attach JWT token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 by clearing auth and redirecting
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
