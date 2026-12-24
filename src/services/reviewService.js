import api from './api';

export const reviewService = {
  async getByGround(groundId) {
    const { data } = await api.get(`/grounds/${groundId}/reviews`);
    return data;
  },

  async getAll() {
    const { data } = await api.get('/reviews');
    return data;
  },

  async create(payload) {
    const { data } = await api.post('/reviews', payload);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`/reviews/${id}`);
    return data;
  },
};
