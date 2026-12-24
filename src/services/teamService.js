import api from './api';

export const teamService = {
  async getAll() {
    const { data } = await api.get('/teams');
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/teams/${id}`);
    return data;
  },

  async create(payload) {
    const { data } = await api.post('/teams', payload);
    return data;
  },

  async requestJoin(teamId) {
    const { data } = await api.post(`/teams/${teamId}/join`);
    return data;
  },

  async respondRequest(teamId, requestId, action) {
    const { data } = await api.patch(`/teams/${teamId}/requests/${requestId}`, {
      action,
    });
    return data;
  },

  async inviteMember(teamId, payload) {
    const { data } = await api.post(`/teams/${teamId}/invite`, payload);
    return data;
  },

  async leaveTeam(teamId) {
    const { data } = await api.post(`/teams/${teamId}/leave`);
    return data;
  },
};
