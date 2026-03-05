import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jinglesApi, type Jingle, type Usage } from '../lib/api';

export default function Dashboard() {
  const [jingles, setJingles] = useState<Jingle[]>([]);
  const [usage, setUsage] = useState<Usage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([jinglesApi.list(), jinglesApi.usage()])
      .then(([j, u]) => {
        setJingles(j);
        setUsage(u);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Carregando...</p>;

  const statusLabel: Record<string, string> = {
    draft: 'Rascunho',
    aguardando_producao: 'Aguardando produção',
    em_producao: 'Em produção',
    finalizado: 'Finalizado',
  };

  return (
    <div>
      <h1 style={{ margin: '0 0 8px' }}>Dashboard</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Resumo dos seus projetos e uso do plano
      </p>

      {usage && (
        <div
          style={{
            padding: 20,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            marginBottom: 24,
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '1rem' }}>Uso deste mês</h2>
          <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>
            {usage.used} {usage.limit == null ? 'gerações' : `de ${usage.limit} usadas`}
          </p>
          {usage.limit != null && (
            <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {usage.allowed
                ? `${usage.limit - usage.used} gerações restantes`
                : 'Limite do plano atingido'}
            </p>
          )}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: '1.125rem' }}>Projetos recentes</h2>
        <Link
          to="/jingles/new"
          style={{
            padding: '8px 16px',
            background: 'var(--primary)',
            color: 'white',
            borderRadius: 'var(--radius)',
            fontWeight: 600,
          }}
        >
          Novo jingle
        </Link>
      </div>

      {jingles.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>
          Nenhum projeto ainda. <Link to="/jingles/new">Criar primeiro jingle</Link>
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {jingles.slice(0, 5).map((j) => (
            <li
              key={j.id}
              style={{
                padding: 16,
                marginBottom: 8,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
              }}
            >
              <Link to={`/jingles/${j.id}`} style={{ color: 'inherit', fontWeight: 500 }}>
                {j.nomeEmpresa}
              </Link>
              <span
                style={{
                  marginLeft: 8,
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  textTransform: 'capitalize',
                }}
              >
                {statusLabel[j.status] ?? j.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
