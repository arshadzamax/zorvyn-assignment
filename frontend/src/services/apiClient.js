import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Request interceptor — attach JWT
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('finance_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('finance_token');
      localStorage.removeItem('finance_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth ─────────────────────────────────────────────
export const authApi = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  me: () => apiClient.get('/auth/me'),
};

// ─── Financial Records ────────────────────────────────
export const recordsApi = {
  list: (params) => apiClient.get('/records', { params }),
  get: (id) => apiClient.get(`/records/${id}`),
  create: (data) => apiClient.post('/records', data),
  update: (id, data) => apiClient.put(`/records/${id}`, data),
  delete: (id) => apiClient.delete(`/records/${id}`),
};

// ─── Analytics ────────────────────────────────────────
export const analyticsApi = {
  summary: () => apiClient.get('/analytics/summary'),
  monthly: () => apiClient.get('/analytics/monthly'),
  categories: (type) => apiClient.get('/analytics/categories', { params: type ? { type } : {} }),
  recent: (limit = 10) => apiClient.get('/analytics/recent', { params: { limit } }),
};

// ─── Users ────────────────────────────────────────────
export const usersApi = {
  list: (params) => apiClient.get('/users', { params }),
  updateRole: (id, role) => apiClient.patch(`/users/${id}/role`, { role }),
  updateStatus: (id, is_active) => apiClient.patch(`/users/${id}/status`, { is_active }),
};

export default apiClient;
