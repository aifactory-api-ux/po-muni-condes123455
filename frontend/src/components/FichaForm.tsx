import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFichas } from '../hooks/useFichas';
import { PacFichaCreate } from '../models/PacFicha';
import { RequerimientoFichaCreate } from '../models/RequerimientoFicha';
import { useItems } from '../hooks/useItems';

interface FichaFormProps {
  onSubmit?: (data: PacFichaCreate) => void;
  loading?: boolean;
}

export function FichaForm() {
  const navigate = useNavigate();
  const { createFicha, addItem } = useFichas();
  const { items, fetchItems } = useItems();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('borrador');
  const [userId] = useState('1');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newItem, setNewItem] = useState<RequerimientoFichaCreate | null>(null);
  const [createdFichaId, setCreatedFichaId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const ficha = await createFicha({ userId, title, status });
      setCreatedFichaId(ficha.id);
      setStep(2);
      fetchItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create ficha');
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async () => {
    if (!createdFichaId || !newItem) return;

    setLoading(true);
    setError(null);

    try {
      await addItem(createdFichaId, newItem);
      setNewItem(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    navigate('/fichas');
  };

  if (step === 1) {
    return (
      <div>
        <h2>Crear Ficha PAC - Paso 1: Datos Basicos</h2>
        <div style={{ background: '#f5f5f5', padding: '10px', marginBottom: '15px' }}>
          <strong>Ayuda:</strong> Ingrese el titulo y estado de la Ficha PAC.
        </div>
        <form onSubmit={handleSubmit}>
          {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Titulo:</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              style={{ width: '100%', padding: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Estado:</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="borrador">Borrador</option>
              <option value="pendiente">Pendiente</option>
              <option value="aprobado">Aprobado</option>
              <option value="rechazado">Rechazado</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" disabled={loading}>
              {loading ? 'Guardando...' : 'Siguiente'}
            </button>
            <button type="button" onClick={() => navigate('/fichas')}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <h2>Crear Ficha PAC - Paso 2: Requerimientos</h2>
      <div style={{ background: '#f5f5f5', padding: '10px', marginBottom: '15px' }}>
        <strong>Ayuda:</strong> Agregue los items requeridos para esta ficha.
      </div>

      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

      <div style={{ marginBottom: '20px' }}>
        <h3>Agregar Requerimiento</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Item:</label>
            <select
              value={newItem?.itemId || ''}
              onChange={e => setNewItem({ ...newItem!, itemId: e.target.value, description: '', quantity: 1, estimatedCost: 0 })}
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="">Seleccione un item</option>
              {items.map(item => (
                <option key={item.id} value={item.id}>
                  {item.code} - {item.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Cantidad:</label>
            <input
              type="number"
              value={newItem?.quantity || 1}
              onChange={e => setNewItem({ ...newItem!, quantity: parseInt(e.target.value) || 1 })}
              min="1"
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Costo Estimado:</label>
            <input
              type="number"
              value={newItem?.estimatedCost || 0}
              onChange={e => setNewItem({ ...newItem!, estimatedCost: parseFloat(e.target.value) || 0 })}
              min="0"
              step="0.01"
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Descripcion:</label>
            <input
              type="text"
              value={newItem?.description || ''}
              onChange={e => setNewItem({ ...newItem!, description: e.target.value })}
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
        </div>
        <button
          onClick={handleAddItem}
          disabled={loading || !newItem?.itemId}
          style={{ marginTop: '10px' }}
        >
          Agregar Item
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={handleSaveDraft} disabled={loading}>
          Guardar como Borrador
        </button>
        <button onClick={() => setStep(3)}>
          Siguiente
        </button>
      </div>
    </div>
  );
}