import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { usersApi } from '../api/users';
import { User } from '../models/User';

interface UserProfileProps {
  user?: User;
}

export function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const data = await usersApi.getUser(id);
        setUser(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return <div>Cargando perfil...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  if (!user) {
    return <div>Usuario no encontrado</div>;
  }

  return (
    <div>
      <h2>Perfil de Usuario</h2>
      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', maxWidth: '400px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>ID:</label>
          <span>{user.id}</span>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Nombre:</label>
          <span>{user.name}</span>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Email:</label>
          <span>{user.email}</span>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Rol:</label>
          <span style={{
            background: user.role.includes('Administrador') ? '#ff6b6b' : '#4ecdc4',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px'
          }}>
            {user.role}
          </span>
        </div>
      </div>
    </div>
  );
}