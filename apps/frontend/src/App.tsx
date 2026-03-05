import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import JinglesList from './pages/JinglesList';
import JingleNew from './pages/JingleNew';
import JingleDetail from './pages/JingleDetail';
import Plans from './pages/Plans';
import AdminJingles from './pages/AdminJingles';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { token, isLoading } = useAuth();
  if (isLoading) return <div style={{ padding: 40, textAlign: 'center' }}>Carregando...</div>;
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/plans" element={<Plans />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="jingles" element={<JinglesList />} />
        <Route path="jingles/new" element={<JingleNew />} />
        <Route path="jingles/:id" element={<JingleDetail />} />
        <Route path="admin" element={<AdminJingles />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
