import { useState, useCallback } from 'react';
import { PacFicha, PacFichaCreate } from '../models/PacFicha';
import { RequerimientoFicha, RequerimientoFichaCreate } from '../models/RequerimientoFicha';
import { fichasApi } from '../api/fichas';

export function useFichas() {
  const [fichas, setFichas] = useState<PacFicha[]>([]);
  const [requerimientos, setRequerimientos] = useState<Record<string, RequerimientoFicha[]>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFichas = useCallback(async (userId?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fichasApi.getFichas(userId);
      setFichas(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch fichas');
    } finally {
      setLoading(false);
    }
  }, []);

  const createFicha = useCallback(async (data: PacFichaCreate) => {
    setLoading(true);
    setError(null);
    try {
      const newFicha = await fichasApi.createFicha(data);
      setFichas(prev => [...prev, newFicha]);
      return newFicha;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create ficha');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const addItem = useCallback(async (fichaId: string, data: RequerimientoFichaCreate) => {
    setLoading(true);
    setError(null);
    try {
      const newItem = await fichasApi.addItem(fichaId, data);
      setRequerimientos(prev => ({
        ...prev,
        [fichaId]: [...(prev[fichaId] || []), newItem],
      }));
      return newItem;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRequerimientos = useCallback(async (fichaId: string) => {
    try {
      const data = await fichasApi.getItems(fichaId);
      setRequerimientos(prev => ({ ...prev, [fichaId]: data }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch requerimientos');
    }
  }, []);

  return {
    fichas,
    requerimientos,
    loading,
    error,
    createFicha,
    addItem,
    fetchFichas,
    fetchRequerimientos,
  };
}