import api from './api';

export const adminService = {
  async getOverview() {
    const { data } = await api.get('/admin/overview');
    return data;
  },

  async getUsers(params = {}) {
    const { data } = await api.get('/admin/users', { params });
    return data;
  },

  async toggleUserStatus(userId, status) {
    const { data } = await api.patch(`/admin/users/${userId}/status`, {
      status,
    });
    return data;
  },

  async reviewGround(groundId, decision) {
    const { data } = await api.patch(`/admin/grounds/${groundId}/approval`, {
      status: decision,
    });
    return data;
  },

  async getBookings(params = {}) {
    const { data } = await api.get('/admin/bookings', { params });
    return data;
  },

  async getComplaints() {
    const { data } = await api.get('/admin/complaints');
    return data;
  },

  async updateComplaintStatus(id, status) {
    const { data } = await api.patch(`/admin/complaints/${id}`, { status });
    return data;
  },
};
