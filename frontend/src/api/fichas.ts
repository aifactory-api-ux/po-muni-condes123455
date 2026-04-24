import axios from 'axios';
import { PacFicha, PacFichaCreate } from '../models/PacFicha';
import { RequerimientoFicha, RequerimientoFichaCreate } from '../models/RequerimientoFicha';

const API_URL = import.meta.env.VITE_PAC_SERVICE_URL || 'http://localhost:9001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fichasApi = {
  getFichas: async (userId?: string): Promise<PacFicha[]> => {
    const params = userId ? { userId } : {};
    const response = await api.get('/fichas', { params });
    return response.data;
  },

  getFicha: async (id: string): Promise<PacFicha> => {
    const response = await api.get(`/fichas/${id}`);
    return response.data;
  },

  createFicha: async (data: PacFichaCreate): Promise<PacFicha> => {
    const response = await api.post('/fichas', data);
    return response.data;
  },

  addItem: async (fichaId: string, data: RequerimientoFichaCreate): Promise<RequerimientoFicha> => {
    const response = await api.post(`/fichas/${fichaId}/items`, data);
    return response.data;
  },

  getItems: async (fichaId: string): Promise<RequerimientoFicha[]> => {
    const response = await api.get(`/fichas/${fichaId}/items`);
    return response.data;
  },
};