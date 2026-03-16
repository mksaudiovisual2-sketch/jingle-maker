/// <reference types="vite/client" />

const BASE = import.meta.env.VITE_API_BASE || '/api';

function getToken(): string | null {
  return localStorage.getItem('token');
}

export async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || 'Erro na requisição');
  }
  return res.json();
}

export interface MeUser {
  id: string;
  nome: string;
  email: string;
  plano: string;
  role: string;
  createdAt: string;
}

export const authApi = {
  login: (email: string, senha: string) =>
    api<{ accessToken: string; userId: string; email: string; role: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    }),
  register: (data: { nome: string; email: string; senha: string; plano: string }) =>
    api<{ accessToken: string; userId: string; email: string; role: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  me: () => api<MeUser>('/auth/me'),
};

export interface Plan {
  slug: string;
  name: string;
  generationsPerMonth: number | null;
}

export const plansApi = {
  list: () => api<Plan[]>('/plans'),
};

export interface Jingle {
  id: string;
  userId: string;
  nomeEmpresa: string;
  segmento: string;
  estilo: string;
  publicoAlvo: string;
  diferenciais: string;
  letraGerada: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface Usage {
  allowed: boolean;
  used: number;
  limit: number | null;
}

interface CreateJingleData {
  nomeEmpresa: string;
  segmento: string;
  estilo: string;
  publicoAlvo: string;
  diferenciais: string;
}

export const jinglesApi = {
  list: () => api<Jingle[]>('/jingles'),
  get: (id: string) => api<Jingle>(`/jingles/${id}`),
  usage: () => api<Usage>('/jingles/usage'),
  create: (data: CreateJingleData) =>
    api<Jingle & { letraEstruturada?: { verso: string[]; refrao: string; callToAction: string; raw: string } }>(
      '/jingles',
      { method: 'POST', body: JSON.stringify(data) }
    ),
  update: (id: string, data: Partial<CreateJingleData>) =>
    api<Jingle>(`/jingles/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  solicitarProducao: (id: string) =>
    api<Jingle>(`/jingles/${id}/solicitar-producao`, { method: 'POST' }),
  regenerar: (id: string) =>
    api<Jingle & { letraEstruturada?: { verso: string[]; refrao: string; callToAction: string; raw: string } }>(
      `/jingles/${id}/regenerar`,
      { method: 'POST' },
    ),
};

export interface AdminJingle extends Jingle {
  user: {
    id: string;
    nome: string;
    email: string;
    plano: string;
  };
}

export const adminApi = {
  listJingles: (params?: { status?: string; q?: string }) => {
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.q) qs.set('q', params.q);
    const search = qs.toString();
    return api<AdminJingle[]>(`/admin/jingles${search ? `?${search}` : ''}`);
  },
  updateStatus: (id: string, status: string) =>
    api<AdminJingle>(`/admin/jingles/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
