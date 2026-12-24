import api from './api';

export const tournamentService = {
  async getAll(params = {}) {
    const { data } = await api.get('/tournaments', { params });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/tournaments/${id}`);
    return data;
  },

  async registerTeam(tournamentId, teamId) {
    const { data } = await api.post(`/tournaments/${tournamentId}/register`, {
      teamId,
    });
    return data;
  },

  async create(payload) {
    const { data } = await api.post('/tournaments', payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await api.put(`/tournaments/${id}`, payload);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`/tournaments/${id}`);
    return data;
  },
};
