import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({baseURL: API_BASE_URL});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error)
);

api.interceptors.response.use((response) => response, (error) => {
  if (error.response) {
    if (error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      if(window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    if (error.response.status === 429) {
      error.message = 'Too many requests. Please wait a moment and try again.';
    }
  }
  return Promise.reject(error);
});

export { API_BASE_URL };
export default api;
