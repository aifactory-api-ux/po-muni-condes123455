import axios from 'axios';
import { Documento, DocumentoCreate } from '../models/Documento';

const API_URL = import.meta.env.VITE_DOCUMENT_SERVICE_URL || 'http://localhost:9002';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const documentosApi = {
  uploadDocument: async (data: DocumentoCreate): Promise<Documento> => {
    const response = await api.post('/documentos', data);
    return response.data;
  },

  getDocumentos: async (fichaId: string): Promise<Documento[]> => {
    const response = await api.get(`/fichas/${fichaId}/documentos`);
    return response.data;
  },
};