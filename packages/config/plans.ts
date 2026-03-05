/**
 * Definição centralizada dos planos do SaaS.
 * Facilita uso no backend e futuro frontend/Stripe.
 */
export type PlanSlug = 'start' | 'pro' | 'premium';

export interface PlanConfig {
  slug: PlanSlug;
  name: string;
  generationsPerMonth: number | null; // null = ilimitado
}

export const PLANS: Record<PlanSlug, PlanConfig> = {
  start: {
    slug: 'start',
    name: 'Start',
    generationsPerMonth: 3,
  },
  pro: {
    slug: 'pro',
    name: 'Pro',
    generationsPerMonth: 10,
  },
  premium: {
    slug: 'premium',
    name: 'Premium',
    generationsPerMonth: null,
  },
};

export function getPlanBySlug(slug: string): PlanConfig | undefined {
  return PLANS[slug as PlanSlug];
}

export function isUnlimitedPlan(slug: string): boolean {
  const plan = getPlanBySlug(slug);
  return plan ? plan.generationsPerMonth === null : false;
}
