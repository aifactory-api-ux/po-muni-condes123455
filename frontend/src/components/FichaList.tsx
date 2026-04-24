import { useEffect } from 'react';
import { useFichas } from '../hooks/useFichas';
import { PacFicha } from '../models/PacFicha';
import { formatDate } from '../utils/date';

interface FichaListProps {
  fichas: PacFicha[];
  onSelect: (id: string) => void;
}

export function FichaList() {
  const { fichas, loading, error, fetchFichas } = useFichas();

  useEffect(() => {
    fetchFichas();
  }, [fetchFichas]);

  if (loading) {
    return <div>Cargando fichas...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Fichas PAC</h2>
      <a href="/fichas/new">
        <button style={{ marginBottom: '10px', padding: '8px 16px' }}>
          Crear Nueva Ficha
        </button>
      </a>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th style={{ textAlign: 'left', padding: '8px' }}>ID</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Titulo</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Estado</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Creado</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {fichas.map(ficha => (
            <tr key={ficha.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '8px' }}>{ficha.id.substring(0, 8)}...</td>
              <td style={{ padding: '8px' }}>{ficha.title}</td>
              <td style={{ padding: '8px' }}>{ficha.status}</td>
              <td style={{ padding: '8px' }}>{formatDate(ficha.createdAt)}</td>
              <td style={{ padding: '8px' }}>
                <a href={`/fichas/${ficha.id}/edit`}>
                  <button style={{ marginRight: '5px' }}>Editar</button>
                </a>
                <a href={`/documentos/${ficha.id}`}>
                  <button>Documentos</button>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}