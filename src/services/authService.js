import api from './api';

export const authService = {
  async login(credentials) {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },

  async register(payload) {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },

  async getCurrentUser() {
    const { data } = await api.get('/auth/me');
    return data;
  },

  async forgotPassword(email) {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },

  async changePassword(payload) {
    const { data } = await api.put('/auth/change-password', payload);
    return data;
  },

  async updateProfile(payload) {
    const { data } = await api.put('/users/me', payload);
    return data;
  },
};
