import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { plansApi, type Plan } from '../lib/api';

export default function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [plano, setPlano] = useState('start');
  const [plans, setPlans] = useState<Plan[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    plansApi.list().then(setPlans).catch(() => setPlans([]));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ nome, email, senha, plano });
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao cadastrar');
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
        padding: 24,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          padding: 32,
          background: 'var(--surface)',
          borderRadius: 12,
          border: '1px solid var(--border)',
        }}
      >
        <h1 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>Criar conta</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>MKS Áudio Marketing</p>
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
          <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Nome</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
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
            minLength={6}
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
          <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Plano</label>
          <select
            value={plano}
            onChange={(e) => setPlano(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              marginBottom: 24,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text)',
            }}
          >
            {plans.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} {p.generationsPerMonth == null ? '(ilimitado)' : `(${p.generationsPerMonth}/mês)`}
              </option>
            ))}
            {plans.length === 0 && (
              <>
                <option value="start">Start (3/mês)</option>
                <option value="pro">Pro (10/mês)</option>
                <option value="premium">Premium (ilimitado)</option>
              </>
            )}
          </select>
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
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>
        <p style={{ marginTop: 24, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
