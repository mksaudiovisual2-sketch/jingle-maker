import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, senha);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao entrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          padding: 32,
          background: 'var(--surface)',
          borderRadius: 12,
          border: '1px solid var(--border)',
        }}
      >
        <h1 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>MKS Áudio Marketing</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Entre na sua conta</p>
        <form onSubmit={handleSubmit}>
          {error && (
            <div
              style={{
                marginBottom: 16,
                padding: 12,
                background: 'rgba(239,68,68,0.15)',
                color: 'var(--error)',
                borderRadius: 'var(--radius)',
              }}
            >
              {error}
            </div>
          )}
          <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px 12px',
              marginBottom: 16,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text)',
            }}
          />
          <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px 12px',
              marginBottom: 24,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text)',
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 12,
              background: 'var(--primary)',
              border: 'none',
              borderRadius: 'var(--radius)',
              color: 'white',
              fontWeight: 600,
            }}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <p style={{ marginTop: 24, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Não tem conta? <Link to="/register">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
