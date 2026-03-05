import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jinglesApi, type Jingle } from '../lib/api';

const statusLabel: Record<string, string> = {
  draft: 'Rascunho',
  aguardando_producao: 'Aguardando produção',
  em_producao: 'Em produção',
  finalizado: 'Finalizado',
};

export default function JinglesList() {
  const [jingles, setJingles] = useState<Jingle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jinglesApi.list().then(setJingles).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Projetos de jingle</h1>
        <Link
          to="/jingles/new"
          style={{
            padding: '10px 20px',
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
          Nenhum projeto. <Link to="/jingles/new">Criar o primeiro</Link>.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {jingles.map((j) => (
            <Link
              key={j.id}
              to={`/jingles/${j.id}`}
              style={{
                display: 'block',
                padding: 20,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <strong style={{ fontSize: '1.125rem' }}>{j.nomeEmpresa}</strong>
                  <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    {j.segmento} · {j.publicoAlvo}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    padding: '4px 8px',
                    background: 'var(--bg)',
                    borderRadius: 'var(--radius)',
                    textTransform: 'capitalize',
                  }}
                >
                  {statusLabel[j.status] ?? j.status}
                </span>
              </div>
              <p style={{ margin: '8px 0 0', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                Criado em {new Date(j.createdAt).toLocaleDateString('pt-BR')}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
