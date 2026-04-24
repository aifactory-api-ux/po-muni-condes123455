import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useFichas } from '../../src/hooks/useFichas';

vi.mock('../../src/api/fichas', () => ({
  fichasApi: {
    getFichas: vi.fn(),
    createFicha: vi.fn(),
    addItem: vi.fn(),
    getItems: vi.fn(),
  },
}));

import { fichasApi } from '../../src/api/fichas';

describe('useFichas', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchFichas loads fichas successfully', async () => {
    const mockFichas = [{ id: '1', userId: 'u1', title: 'Ficha 1', status: 'draft', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }];
    (fichasApi.getFichas as any).mockResolvedValue(mockFichas);

    const { result } = renderHook(() => useFichas());
    result.current.fetchFichas();

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.fichas).toEqual(mockFichas);
  });

  it('createFicha creates and adds to list', async () => {
    const newFicha = { id: '1', userId: 'u1', title: 'New Ficha', status: 'draft', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    (fichasApi.createFicha as any).mockResolvedValue(newFicha);

    const { result } = renderHook(() => useFichas());
    await result.current.createFicha({ userId: 'u1', title: 'New Ficha', status: 'draft' });

    expect(result.current.fichas).toContainEqual(newFicha);
  });

  it('addItem adds requirement to ficha', async () => {
    const newItem = { id: '1', pacFichaId: 'f1', description: 'Item 1', itemId: 'i1', quantity: 2, estimatedCost: 100.0 };
    (fichasApi.addItem as any).mockResolvedValue(newItem);

    const { result } = renderHook(() => useFichas());
    await result.current.addItem('f1', { description: 'Item 1', itemId: 'i1', quantity: 2, estimatedCost: 100.0 });

    expect(result.current.requerimientos['f1']).toContainEqual(newItem);
  });

  it('fetchRequerimientos loads requerimientos for ficha', async () => {
    const reqs = [{ id: '1', pacFichaId: 'f1', description: 'Req 1', itemId: 'i1', quantity: 1, estimatedCost: 50.0 }];
    (fichasApi.getItems as any).mockResolvedValue(reqs);

    const { result } = renderHook(() => useFichas());
    await result.current.fetchRequerimientos('f1');

    expect(result.current.requerimientos['f1']).toEqual(reqs);
  });
});