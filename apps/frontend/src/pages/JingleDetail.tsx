import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jinglesApi, type Jingle } from '../lib/api';

const statusLabel: Record<string, string> = {
  draft: 'Rascunho',
  aguardando_producao: 'Aguardando produção',
  em_producao: 'Em produção',
  finalizado: 'Finalizado',
};

export default function JingleDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [jingle, setJingle] = useState<Jingle | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);
  const [error, setError] = useState('');
  const [nomeEmpresa, setNomeEmpresa] = useState('');
  const [segmento, setSegmento] = useState('');
  const [estilo, setEstilo] = useState<'animado' | 'emocional' | 'moderno'>('moderno');
  const [publicoAlvo, setPublicoAlvo] = useState('');
  const [diferenciais, setDiferenciais] = useState('');

  useEffect(() => {
    if (!id) return;
    jinglesApi
      .get(id)
      .then((data) => {
        setJingle(data);
        setNomeEmpresa(data.nomeEmpresa);
        setSegmento(data.segmento);
        setEstilo(data.estilo as 'animado' | 'emocional' | 'moderno');
        setPublicoAlvo(data.publicoAlvo);
        setDiferenciais(data.diferenciais);
      })
      .catch(() => setError('Projeto não encontrado'))
      .finally(() => setLoading(false));
  }, [id]);

  const solicitarProducao = async () => {
    if (!id) return;
    setActionLoading(true);
    setError('');
    try {
      const updated = await jinglesApi.solicitarProducao(id);
      setJingle(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao solicitar');
    } finally {
      setActionLoading(false);
    }
  };

  const salvarERegenerar = async () => {
    if (!id || !jingle) return;
    setRegenLoading(true);
    setError('');
    try {
      const updated = await jinglesApi.update(id, {
        nomeEmpresa,
        segmento,
        estilo,
        publicoAlvo,
        diferenciais,
      });
      const regenerated = await jinglesApi.regenerar(id);
      setJingle(regenerated);
      setNomeEmpresa(regenerated.nomeEmpresa);
      setSegmento(regenerated.segmento);
      setEstilo(regenerated.estilo as 'animado' | 'emocional' | 'moderno');
      setPublicoAlvo(regenerated.publicoAlvo);
      setDiferenciais(regenerated.diferenciais);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao regerar letra');
    } finally {
      setRegenLoading(false);
    }
  };

  if (loading || !id) return <p>Carregando...</p>;
  if (error && !jingle) return <p>{error}</p>;
  if (!jingle) return null;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <button
          type="button"
          onClick={() => navigate('/jingles')}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            marginBottom: 8,
            padding: 0,
          }}
        >
          ← Voltar aos projetos
        </button>
        <h1 style={{ margin: '0 0 8px' }}>{jingle.nomeEmpresa}</h1>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          {jingle.segmento} · {statusLabel[jingle.status] ?? jingle.status}
        </p>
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

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 24,
        }}
      >
        <div>
          <h2 style={{ fontSize: '1rem', marginBottom: 12 }}>Briefing</h2>
          <div
            style={{
              padding: 20,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
            }}
          >
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Nome da empresa</label>
            <input
              type="text"
              value={nomeEmpresa}
              onChange={(e) => setNomeEmpresa(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                marginBottom: 12,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text)',
              }}
            />
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Segmento</label>
            <input
              type="text"
              value={segmento}
              onChange={(e) => setSegmento(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                marginBottom: 12,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text)',
              }}
            />
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Estilo</label>
            <select
              value={estilo}
              onChange={(e) => setEstilo(e.target.value as typeof estilo)}
              style={{
                width: '100%',
                padding: '8px 10px',
                marginBottom: 12,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text)',
              }}
            >
              <option value="animado">Animado</option>
              <option value="emocional">Emocional</option>
              <option value="moderno">Moderno</option>
            </select>
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Público-alvo</label>
            <input
              type="text"
              value={publicoAlvo}
              onChange={(e) => setPublicoAlvo(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                marginBottom: 12,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text)',
              }}
            />
            <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Diferenciais</label>
            <textarea
              value={diferenciais}
              onChange={(e) => setDiferenciais(e.target.value)}
              rows={3}
              style={{
                width: '100%',
                padding: '8px 10px',
                marginBottom: 8,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text)',
                resize: 'vertical',
              }}
            />
            {jingle.status === 'draft' && (
              <button
                type="button"
                onClick={salvarERegenerar}
                disabled={regenLoading}
                style={{
                  marginTop: 8,
                  padding: '8px 18px',
                  background: 'var(--primary)',
                  border: 'none',
                  borderRadius: 'var(--radius)',
                  color: 'white',
                  fontWeight: 600,
                }}
              >
                {regenLoading ? 'Gerando...' : 'Salvar briefing e gerar novamente'}
              </button>
            )}
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: '1rem', marginBottom: 12 }}>Letra gerada</h2>
          <div
            style={{
              padding: 20,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              whiteSpace: 'pre-wrap',
              fontFamily: 'inherit',
            }}
          >
            {jingle.letraGerada || '— Nenhuma letra gerada ainda. Edite o briefing e gere novamente.'}
          </div>
        </div>
      </div>

      {jingle.status === 'draft' && jingle.letraGerada && (
        <div style={{ marginTop: 24 }}>
          <button
            type="button"
            onClick={solicitarProducao}
            disabled={actionLoading}
            style={{
              padding: '10px 24px',
              background: 'var(--success)',
              border: 'none',
              borderRadius: 'var(--radius)',
              color: 'white',
              fontWeight: 600,
            }}
          >
            {actionLoading ? 'Enviando...' : 'Solicitar produção manual'}
          </button>
          <p style={{ marginTop: 8, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Após solicitar, o status passará para &quot;Aguardando produção&quot; e nossa equipe fará a produção do áudio.
          </p>
        </div>
      )}
    </div>
  );
}
