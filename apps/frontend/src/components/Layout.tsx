import { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { jinglesApi, type Usage } from '../lib/api';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [usage, setUsage] = useState<Usage | null>(null);

  useEffect(() => {
    if (user) jinglesApi.usage().then(setUsage).catch(() => {});
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const usageText = usage
    ? usage.limit == null
      ? `${usage.used} usadas`
      : `${usage.used} de ${usage.limit}`
    : null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link to="/" style={{ fontWeight: 700, fontSize: '1.25rem', color: 'inherit' }}>
          MKS Áudio Marketing
        </Link>
        <nav style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Link to="/">Dashboard</Link>
          <Link to="/jingles">Projetos</Link>
          <Link to="/jingles/new">Novo jingle</Link>
          <Link to="/plans">Planos</Link>
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {user?.nome} · {user?.plano}
            {usageText != null && ` · ${usageText}`}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
              padding: '6px 12px',
              borderRadius: 'var(--radius)',
            }}
          >
            Sair
          </button>
        </nav>
      </header>
      <main style={{ flex: 1, padding: 24 }}>
        <Outlet />
      </main>
    </div>
  );
}
