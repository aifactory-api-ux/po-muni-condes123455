import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useUsers } from '../../src/hooks/useUsers';

vi.mock('../../src/api/users', () => ({
  usersApi: {
    getUsers: vi.fn(),
    getUser: vi.fn(),
  },
}));

import { usersApi } from '../../src/api/users';

describe('useUsers', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchUsers loads users successfully', async () => {
    const mockUsers = [
      { id: '1', name: 'John', email: 'john@test.com', role: 'admin' },
      { id: '2', name: 'Jane', email: 'jane@test.com', role: 'user' },
    ];
    (usersApi.getUsers as any).mockResolvedValue(mockUsers);

    const { result } = renderHook(() => useUsers());
    result.current.fetchUsers();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.users).toEqual(mockUsers);
    expect(result.current.error).toBeNull();
  });

  it('fetchUsers handles error', async () => {
    (usersApi.getUsers as any).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useUsers());
    result.current.fetchUsers();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Network error');
    expect(result.current.users).toEqual([]);
  });

  it('fetchUsers with role parameter', async () => {
    const mockUsers = [{ id: '1', name: 'John', email: 'john@test.com', role: 'admin' }];
    (usersApi.getUsers as any).mockResolvedValue(mockUsers);

    const { result } = renderHook(() => useUsers());
    result.current.fetchUsers('admin');

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(usersApi.getUsers).toHaveBeenCalledWith('admin');
  });
});