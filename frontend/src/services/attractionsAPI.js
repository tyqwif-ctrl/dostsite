import api from './api.js';

export const attractionsAPI = {
  getAttractions: (filters = {}) => api.get('/attractions'),
  getCategories: () => api.get('/categories'),
};