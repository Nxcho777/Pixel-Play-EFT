import apiClient from './apiClient';
export const authService = {
  async session() { const { data } = await apiClient.get('/auth/session'); return data; },
  async login(username, password) {
    await apiClient.post('/auth/login', new URLSearchParams({ username, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return this.session();
  },
  async logout() { await apiClient.post('/auth/logout'); },
};
