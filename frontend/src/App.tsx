import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FichaList } from './components/FichaList';
import { FichaForm } from './components/FichaForm';
import { ItemList } from './components/ItemList';
import { DocumentoUpload } from './components/DocumentoUpload';
import { UserProfile } from './components/UserProfile';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <header style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
          <h1>PO Muni Condes123455 - Plan Anual de Compras</h1>
        </header>
        <Routes>
          <Route path="/" element={<Navigate to="/fichas" replace />} />
          <Route path="/fichas" element={<FichaList />} />
          <Route path="/fichas/new" element={<FichaForm />} />
          <Route path="/fichas/:id/edit" element={<FichaForm />} />
          <Route path="/items" element={<ItemList />} />
          <Route path="/documentos/:fichaId" element={<DocumentoUpload />} />
          <Route path="/users/:id" element={<UserProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;