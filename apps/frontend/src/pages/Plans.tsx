import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { plansApi, type Plan } from '../lib/api';

export default function Plans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    plansApi.list().then(setPlans).catch(() => []).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Carregando planos...</p>;

  const defaultPlans: Plan[] = [
    { slug: 'start', name: 'Start', generationsPerMonth: 3 },
    { slug: 'pro', name: 'Pro', generationsPerMonth: 10 },
    { slug: 'premium', name: 'Premium', generationsPerMonth: null },
  ];
  const list = plans.length ? plans : defaultPlans;

  return (
    <div>
      <h1 style={{ margin: '0 0 8px' }}>Planos</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>
        Escolha o plano ideal para sua empresa. Upgrade quando precisar.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
        }}
      >
        {list.map((plan) => (
          <div
            key={plan.slug}
            style={{
              padding: 24,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
            }}
          >
            <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>{plan.name}</h2>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
              {plan.generationsPerMonth == null
                ? 'Ilimitado'
                : `${plan.generationsPerMonth} gerações/mês`}
            </p>
            <p style={{ margin: '8px 0 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Letras de jingle personalizadas por mês. Produção de áudio sob demanda.
            </p>
            <Link
              to="/register"
              style={{
                display: 'inline-block',
                marginTop: 20,
                padding: '10px 20px',
                background: plan.slug === 'pro' ? 'var(--primary)' : 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: plan.slug === 'pro' ? 'white' : 'var(--text)',
                fontWeight: 600,
              }}
            >
              {plan.slug === 'premium' ? 'Escolher Premium' : plan.slug === 'pro' ? 'Assinar Pro' : 'Começar'}
            </Link>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 24, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        Futuro: integração com Stripe para pagamento e upgrade automático.
      </p>
    </div>
  );
}
