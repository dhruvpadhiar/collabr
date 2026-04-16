import axios from 'axios';
import { getItem } from './storage';

// Change this to your machine's local IP when testing on a physical device
// e.g. 'http://192.168.1.10:5000/api'
const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await getItem('collabr_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
