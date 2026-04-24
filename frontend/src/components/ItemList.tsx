import { useEffect, useState } from 'react';
import { useItems } from '../hooks/useItems';
import { ItemCompra } from '../models/ItemCompra';

interface ItemListProps {
  items: ItemCompra[];
  onSelect: (id: string) => void;
}

export function ItemList() {
  const { items, loading, error, fetchItems } = useItems();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  if (loading) {
    return <div>Cargando items...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  return (
    <div>
      <h2>Items de Compra</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th style={{ textAlign: 'left', padding: '8px' }}>Codigo</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Nombre</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Categoria</th>
            <th style={{ textAlign: 'left', padding: '8px' }}>Accion</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr
              key={item.id}
              style={{
                borderBottom: '1px solid #eee',
                backgroundColor: selectedId === item.id ? '#e6f7ff' : 'transparent'
              }}
            >
              <td style={{ padding: '8px' }}>{item.code}</td>
              <td style={{ padding: '8px' }}>{item.name}</td>
              <td style={{ padding: '8px' }}>{item.category}</td>
              <td style={{ padding: '8px' }}>
                <button onClick={() => handleSelect(item.id)}>
                  {selectedId === item.id ? 'Seleccionado' : 'Seleccionar'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}