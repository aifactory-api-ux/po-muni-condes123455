import axios from 'axios';
import { ItemCompra } from '../models/ItemCompra';

const API_URL = import.meta.env.VITE_ITEM_SERVICE_URL || 'http://localhost:9003';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const itemsApi = {
  getItems: async (): Promise<ItemCompra[]> => {
    const response = await api.get('/items');
    return response.data;
  },

  getItem: async (id: string): Promise<ItemCompra> => {
    const response = await api.get(`/items/${id}`);
    return response.data;
  },
};