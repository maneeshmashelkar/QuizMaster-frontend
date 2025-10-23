import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const adminToken = localStorage.getItem('adminToken');
    const userToken = localStorage.getItem('userToken');
    
    if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    } else if (userToken) {
      config.headers.Authorization = `Bearer ${userToken}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject({ message, status: error.response?.status });
  }
);

export const adminAPI = {
  register: (data) => api.post('/admin/register', data),
  login: (data) => api.post('/admin/login', data),
  createQuiz: (data) => api.post('/admin/quiz', data),
  getQuizzes: () => api.get('/admin/quiz'),
  updateQuiz: (id, data) => api.put(`/admin/quiz/${id}`, data),
  deleteQuiz: (id) => api.delete(`/admin/quiz/${id}`),
};

export const userAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getResults: () => api.get('/result/my-results'),
};

export const publicAPI = {
  getAllQuizzes: () => api.get('/quiz'),
  getQuizById: (id) => api.get(`/quiz/${id}`),
  submitQuiz: (id, data) => api.post(`/quiz/${id}/submit`, data),
};

export default api;

