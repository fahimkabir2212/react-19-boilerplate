const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    logout: `${API_BASE_URL}/auth/logout`,
    me: `${API_BASE_URL}/auth/me`,
  },

  users: {
    list: `${API_BASE_URL}/users`,
    details: (id: string | number) => `${API_BASE_URL}/users/${id}`,
    create: `${API_BASE_URL}/users`,
    update: (id: string | number) => `${API_BASE_URL}/users/${id}`,
  },

  dashboard: {
    stats: `${API_BASE_URL}/dashboard/stats`,
  },
};
