import axios from 'axios';
import { User } from '../models/User';

const API_URL = import.meta.env.VITE_USER_SERVICE_URL || 'http://localhost:9004';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const usersApi = {
  getUser: async (id: string): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  getUsers: async (role?: string): Promise<User[]> => {
    const params = role ? { role } : {};
    const response = await api.get('/users', { params });
    return response.data;
  },
};