import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jinglesApi, type Jingle } from '../lib/api';

const ESTILOS = [
  { value: 'animado', label: 'Animado' },
  { value: 'emocional', label: 'Emocional' },
  { value: 'moderno', label: 'Moderno' },
] as const;

export default function JingleNew() {
  const navigate = useNavigate();
  const [usage, setUsage] = useState<{ allowed: boolean; used: number; limit: number | null } | null>(null);
  const [nomeEmpresa, setNomeEmpresa] = useState('');
  const [segmento, setSegmento] = useState('');
  const [estilo, setEstilo] = useState<'animado' | 'emocional' | 'moderno'>('moderno');
  const [publicoAlvo, setPublicoAlvo] = useState('');
  const [diferenciais, setDiferenciais] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    jinglesApi.usage().then(setUsage).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await jinglesApi.create({
        nomeEmpresa,
        segmento,
        estilo,
        publicoAlvo,
        diferenciais,
      });
      navigate(`/jingles/${(res as Jingle).id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao gerar letra');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%' as const,
    padding: '10px 12px',
    marginBottom: 16,
    background: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: 'var(--text)',
  };

  if (usage && !usage.allowed) {
    return (
      <div>
        <h1 style={{ margin: '0 0 8px' }}>Novo jingle</h1>
        <div
          style={{
            padding: 24,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-muted)',
          }}
        >
          Você atingiu o limite de gerações do seu plano neste mês (
          {usage.used}
          {usage.limit != null ? ` de ${usage.limit}` : ''}). Acesse a página de planos para fazer upgrade.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ margin: '0 0 8px' }}>Novo jingle</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
        Preencha o briefing. A letra será gerada e salva como rascunho.
      </p>
      {usage && (
        <p style={{ marginBottom: 16, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Uso: {usage.used} {usage.limit == null ? 'gerações' : `de ${usage.limit}`} este mês
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: 560,
          padding: 24,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
        }}
      >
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
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Nome da empresa</label>
        <input
          type="text"
          value={nomeEmpresa}
          onChange={(e) => setNomeEmpresa(e.target.value)}
          required
          style={inputStyle}
        />
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Segmento</label>
        <input
          type="text"
          value={segmento}
          onChange={(e) => setSegmento(e.target.value)}
          placeholder="Ex: alimentício, varejo, serviços"
          required
          style={inputStyle}
        />
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Estilo do jingle</label>
        <select
          value={estilo}
          onChange={(e) => setEstilo(e.target.value as typeof estilo)}
          style={inputStyle}
        >
          {ESTILOS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Público-alvo</label>
        <input
          type="text"
          value={publicoAlvo}
          onChange={(e) => setPublicoAlvo(e.target.value)}
          placeholder="Ex: jovens 18-35, empresas"
          required
          style={inputStyle}
        />
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.875rem' }}>Diferenciais (opcional)</label>
        <textarea
          value={diferenciais}
          onChange={(e) => setDiferenciais(e.target.value)}
          placeholder="O que destaca a empresa?"
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '10px 24px',
              background: 'var(--primary)',
              border: 'none',
              borderRadius: 'var(--radius)',
              color: 'white',
              fontWeight: 600,
            }}
          >
            {loading ? 'Gerando...' : 'Gerar letra'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/jingles')}
            style={{
              padding: '10px 24px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text)',
            }}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
