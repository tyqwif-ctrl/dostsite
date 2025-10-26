import axios from 'axios';

const API_BASE = 'http://localhost/backend';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчик для преобразования путей в параметры
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Преобразуем URL в параметры
    if (config.url === '/login') {
      config.url = '/';
      config.data = { ...config.data, action: 'login' };
    } else if (config.url === '/register') {
      config.url = '/';
      config.data = { ...config.data, action: 'register' };
    } else if (config.url === '/logout') {
      config.url = '/';
      config.data = { action: 'logout' };
    } else if (config.url === '/me') {
      config.url = '/';
      config.params = { ...config.params, action: 'me' };
    } else if (config.url === '/attractions') {
      config.url = '/';
      config.params = { ...config.params, action: 'attractions' };
    } else if (config.url === '/categories') {
      config.url = '/';
      config.params = { ...config.params, action: 'categories' };
    }
    
    return config;
  }
);

export const authAPI = {
  login: (credentials) => api.post('/login', credentials),
  register: (userData) => api.post('/register', userData),
  logout: () => api.post('/logout'),
  getMe: () => api.get('/me'),
};

export default api;