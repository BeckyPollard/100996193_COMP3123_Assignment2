import api from './axios';

export const signupUser = (userData) => api.post('/api/v1/user/signup', userData);
export const loginUser = (credentials) => api.post('/api/v1/user/login', credentials);
