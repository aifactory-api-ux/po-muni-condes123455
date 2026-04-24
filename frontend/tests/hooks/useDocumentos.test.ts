import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useDocumentos } from '../../src/hooks/useDocumentos';

vi.mock('../../src/api/documentos', () => ({
  documentosApi: {
    uploadDocument: vi.fn(),
    getDocumentos: vi.fn(),
  },
}));

import { documentosApi } from '../../src/api/documentos';

describe('useDocumentos', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('uploadDocumento uploads and adds to list', async () => {
    const newDoc = { id: '1', fichaId: 'f1', type: 'pdf', url: 'http://test.com/doc.pdf', uploadedAt: new Date().toISOString() };
    (documentosApi.uploadDocument as any).mockResolvedValue(newDoc);

    const { result } = renderHook(() => useDocumentos());
    await result.current.uploadDocumento({ fichaId: 'f1', type: 'pdf', url: 'http://test.com/doc.pdf' });

    expect(result.current.documentos).toContainEqual(newDoc);
  });

  it('uploadDocumento handles error', async () => {
    (documentosApi.uploadDocument as any).mockRejectedValue(new Error('Upload failed'));

    const { result } = renderHook(() => useDocumentos());

    await expect(
      result.current.uploadDocumento({ fichaId: 'f1', type: 'pdf', url: 'http://test.com/doc.pdf' })
    ).rejects.toThrow('Upload failed');
  });

  it('fetchDocumentos loads documentos', async () => {
    const docs = [{ id: '1', fichaId: 'f1', type: 'pdf', url: 'http://test.com/doc.pdf', uploadedAt: new Date().toISOString() }];
    (documentosApi.getDocumentos as any).mockResolvedValue(docs);

    const { result } = renderHook(() => useDocumentos());
    result.current.fetchDocumentos('f1');

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.documentos).toEqual(docs);
  });
});