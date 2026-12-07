import api from './axios';

export const getEmployees = () => api.get('/api/v1/emp/employees');

export const searchEmployees = (params) =>
  api.get('/api/v1/emp/employees/search', { params });

export const getEmployeeById = (eid) =>
  api.get(`/api/v1/emp/employees/${eid}`);

export const createEmployee = (formData) =>
  api.post('/api/v1/emp/employees', formData);

export const updateEmployee = (eid, formData) =>
  api.put(`/api/v1/emp/employees/${eid}`, formData);

export const deleteEmployee = (eid) =>
  api.delete('/api/v1/emp/employees', { params: { eid } });
