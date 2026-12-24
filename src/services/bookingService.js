import api from './api';

export const bookingService = {
  async create(payload) {
    const { data } = await api.post('/bookings', payload);
    return data;
  },

  async getMyBookings() {
    const { data } = await api.get('/bookings/my');
    return data;
  },

  async getOwnerRequests() {
    const { data } = await api.get('/bookings/owner');
    return data;
  },

  async updateStatus(id, status) {
    const { data } = await api.patch(`/bookings/${id}/status`, { status });
    return data;
  },

  async cancel(id) {
    const { data } = await api.patch(`/bookings/${id}/cancel`);
    return data;
  },
};
