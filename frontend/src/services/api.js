import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);

export const getTransactions = (token) =>
  API.get('/transactions', { headers: { Authorization: `Bearer ${token}` } });
export const createTransaction = (data, token) =>
  API.post('/transactions', data, { headers: { Authorization: `Bearer ${token}` } });
export const updateTransaction = (id, data, token) =>
  API.put(`/transactions/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const deleteTransaction = (id, token) =>
  API.delete(`/transactions/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const getSummary = (token) =>
  API.get('/transactions/summary', { headers: { Authorization: `Bearer ${token}` } });