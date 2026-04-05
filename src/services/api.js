import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const registerUser = (data) => API.post('/register', data);
export const loginUser = (data) => API.post('/login', data);
export const getMe = () => API.get('/me');

// Complaints
export const submitComplaint = (data) => API.post('/complaints/', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const getMyComplaints = () => API.get('/complaints/my');
export const getAllComplaints = () => API.get('/complaints/');
export const updateComplaintStatus = (id, data) => API.patch(`/complaints/${id}/status`, data);
export const deleteComplaint = (id) => API.delete(`/complaints/${id}`);