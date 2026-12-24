import api from './api';

export const groundService = {
  async getAll(params = {}) {
    const { data } = await api.get('/grounds', { params });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/grounds/${id}`);
    return data;
  },

  async getAvailability(id, date) {
    const { data } = await api.get(`/grounds/${id}/availability`, {
      params: { date },
    });
    return data;
  },

  async create(payload) {
    const { data } = await api.post('/grounds', payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await api.put(`/grounds/${id}`, payload);
    return data;
  },

  async toggleStatus(id, isActive) {
    const { data } = await api.patch(`/grounds/${id}/status`, { isActive });
    return data;
  },
};
