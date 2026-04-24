import { useState, useCallback } from 'react';
import { Documento, DocumentoCreate } from '../models/Documento';
import { documentosApi } from '../api/documentos';

export function useDocumentos() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadDocumento = useCallback(async (data: DocumentoCreate) => {
    setLoading(true);
    setError(null);
    try {
      const newDoc = await documentosApi.uploadDocument(data);
      setDocumentos(prev => [...prev, newDoc]);
      return newDoc;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload documento');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDocumentos = useCallback(async (fichaId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await documentosApi.getDocumentos(fichaId);
      setDocumentos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch documentos');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    documentos,
    loading,
    error,
    uploadDocumento,
    fetchDocumentos,
  };
}