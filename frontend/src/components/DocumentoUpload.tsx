import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDocumentos } from '../hooks/useDocumentos';
import { DocumentoCreate } from '../models/Documento';
import { formatDate } from '../utils/date';

interface DocumentoUploadProps {
  fichaId: string;
  onUpload?: (data: DocumentoCreate) => void;
  loading?: boolean;
}

export function DocumentoUpload() {
  const { fichaId } = useParams<{ fichaId: string }>();
  const { documentos, loading, error, uploadDocumento, fetchDocumentos } = useDocumentos();
  const [type, setType] = useState('documento');
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (fichaId) {
      fetchDocumentos(fichaId);
    }
  }, [fichaId, fetchDocumentos]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fichaId) return;

    try {
      await uploadDocumento({ fichaId, type, url });
      setUrl('');
    } catch (err) {
      // Error handled by hook
    }
  };

  if (loading) {
    return <div>Cargando documentos...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Documentos de Ficha</h2>
      <a href="/fichas">Volver a Fichas</a>

      <div style={{ marginTop: '20px' }}>
        <h3>Subir Documento</h3>
        <form onSubmit={handleUpload} style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Tipo:</label>
            <select
              value={type}
              onChange={e => setType(e.target.value)}
              style={{ padding: '8px' }}
            >
              <option value="documento">Documento</option>
              <option value="especificacion">Especificacion</option>
              <option value="certificado">Certificado</option>
              <option value="factura">Factura</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>URL:</label>
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              required
              placeholder="https://..."
              style={{ padding: '8px', width: '300px' }}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Subiendo...' : 'Subir'}
          </button>
        </form>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Documentos</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ccc' }}>
              <th style={{ textAlign: 'left', padding: '8px' }}>Tipo</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>URL</th>
              <th style={{ textAlign: 'left', padding: '8px' }}>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {documentos.map(doc => (
              <tr key={doc.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>{doc.type}</td>
                <td style={{ padding: '8px' }}>
                  <a href={doc.url} target="_blank" rel="noopener noreferrer">
                    {doc.url}
                  </a>
                </td>
                <td style={{ padding: '8px' }}>{formatDate(doc.uploadedAt)}</td>
              </tr>
            ))}
            {documentos.length === 0 && (
              <tr>
                <td colSpan={3} style={{ padding: '8px', textAlign: 'center' }}>
                  No hay documentos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}