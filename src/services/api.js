import axios from 'axios';

// API-Basis-URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Axios-Instanz erstellen
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request-Interceptor für Auth-Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response-Interceptor für Fehlerbehandlung
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token ist ungültig, Benutzer ausloggen
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API-Endpunkte
export const authAPI = {
  login: (phoneNumber) => api.post('/auth/login', { phone_number: phoneNumber }),
  me: () => api.get('/auth/me'),
};

export const botsAPI = {
  getAll: () => api.get('/bots/'),
  create: (botData) => api.post('/bots/', botData),
  update: (id, botData) => api.put(`/bots/${id}`, botData),
  delete: (id) => api.delete(`/bots/${id}`),
  start: (id) => api.post(`/bots/${id}/start`),
  stop: (id) => api.post(`/bots/${id}/stop`),
};

export const groupsAPI = {
  getAll: () => api.get('/groups/'),
  create: (groupData) => api.post('/groups/', groupData),
  update: (id, groupData) => api.put(`/groups/${id}`, groupData),
  delete: (id) => api.delete(`/groups/${id}`),
};

export const messagesAPI = {
  getAll: () => api.get('/messages/'),
  create: (messageData) => api.post('/messages/', messageData),
  update: (id, messageData) => api.put(`/messages/${id}`, messageData),
  delete: (id) => api.delete(`/messages/${id}`),
  send: (id) => api.post(`/messages/${id}/send`),
};

export const sessionsAPI = {
  upload: (formData) => api.post('/sessions/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  getAll: () => api.get('/sessions/'),
  delete: (id) => api.delete(`/sessions/${id}`),
};

export default api;
