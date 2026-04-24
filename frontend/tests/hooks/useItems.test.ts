import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useItems } from '../../src/hooks/useItems';

vi.mock('../../src/api/items', () => ({
  itemsApi: {
    getItems: vi.fn(),
  },
}));

import { itemsApi } from '../../src/api/items';

describe('useItems', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchItems loads items successfully', async () => {
    const mockItems = [
      { id: '1', name: 'Item 1', description: 'Desc 1', unitPrice: 10.0, stock: 5 },
      { id: '2', name: 'Item 2', description: 'Desc 2', unitPrice: 20.0, stock: 10 },
    ];
    (itemsApi.getItems as any).mockResolvedValue(mockItems);

    const { result } = renderHook(() => useItems());
    result.current.fetchItems();

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.items).toEqual(mockItems);
  });

  it('fetchItems handles error', async () => {
    (itemsApi.getItems as any).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useItems());
    result.current.fetchItems();

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network error');
    expect(result.current.items).toEqual([]);
  });
});