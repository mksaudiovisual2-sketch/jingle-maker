import { useEffect, useState } from 'react';
import { adminApi, type AdminJingle } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';

const STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'draft', label: 'Rascunho' },
  { value: 'aguardando_producao', label: 'Aguardando produção' },
  { value: 'em_producao', label: 'Em produção' },
  { value: 'finalizado', label: 'Finalizado' },
] as const;

const statusLabel: Record<string, string> = {
  draft: 'Rascunho',
  aguardando_producao: 'Aguardando produção',
  em_producao: 'Em produção',
  finalizado: 'Finalizado',
};

export default function AdminJingles() {
  const { user } = useAuth();
  const [items, setItems] = useState<AdminJingle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<string>('');
  const [q, setQ] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (user?.role !== 'admin') {
      setLoading(false);
      return;
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const load = async (override?: { status?: string; q?: string }) => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    setError('');
    try {
      const res = await adminApi.listJingles({
        status: (override?.status ?? status) || undefined,
        q: (override?.q ?? q) || undefined,
      });
      setItems(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar jingles');
    } finally {
      setLoading(false);
    }
  };

  const handleChangeStatus = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    setError('');
    try {
      const updated = await adminApi.updateStatus(id, newStatus);
      setItems((prev) => prev.map((j) => (j.id === id ? updated : j)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao atualizar status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (!user || user.role !== 'admin') {
    return <p>Você não tem permissão para acessar a área admin.</p>;
  }

  return (
    <div>
      <h1 style={{ margin: '0 0 8px' }}>Admin · Jingles</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Visualize todos os projetos de jingle e atualize o status de produção.
      </p>

      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 16,
          alignItems: 'center',
        }}
      >
        <select
          value={status}
          onChange={(e) => {
            const v = e.target.value;
            setStatus(v);
            load({ status: v });
          }}
          style={{
            padding: '8px 10px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text)',
          }}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Buscar por empresa ou segmento"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') load();
          }}
          style={{
            flex: 1,
            padding: '8px 10px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text)',
          }}
        />
        <button
          type="button"
          onClick={() => load()}
          style={{
            padding: '8px 16px',
            background: 'var(--primary)',
            border: 'none',
            borderRadius: 'var(--radius)',
            color: 'white',
            fontWeight: 600,
          }}
        >
          Filtrar
        </button>
      </div>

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

      {loading ? (
        <p>Carregando...</p>
      ) : items.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>Nenhum projeto encontrado.</p>
      ) : (
        <div
          style={{
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.875rem',
            }}
          >
            <thead>
              <tr
                style={{
                  background: 'var(--surface)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <th style={{ textAlign: 'left', padding: 10 }}>Empresa</th>
                <th style={{ textAlign: 'left', padding: 10 }}>Segmento</th>
                <th style={{ textAlign: 'left', padding: 10 }}>Cliente</th>
                <th style={{ textAlign: 'left', padding: 10 }}>Status</th>
                <th style={{ textAlign: 'left', padding: 10 }}>Criado em</th>
              </tr>
            </thead>
            <tbody>
              {items.map((j) => (
                <tr
                  key={j.id}
                  style={{
                    background: 'var(--bg)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <td style={{ padding: 10 }}>{j.nomeEmpresa}</td>
                  <td style={{ padding: 10 }}>{j.segmento}</td>
                  <td style={{ padding: 10 }}>
                    <div>{j.user.nome}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{j.user.email}</div>
                  </td>
                  <td style={{ padding: 10 }}>
                    <select
                      value={j.status}
                      disabled={updatingId === j.id}
                      onChange={(e) => handleChangeStatus(j.id, e.target.value)}
                      style={{
                        padding: '4px 8px',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius)',
                        color: 'var(--text)',
                      }}
                    >
                      {STATUS_OPTIONS.filter((s) => s.value).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {statusLabel[opt.value] ?? opt.value}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: 10 }}>
                    {new Date(j.createdAt).toLocaleString('pt-BR', {
                      dateStyle: 'short',
                      timeStyle: 'short',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

