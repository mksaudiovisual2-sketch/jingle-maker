import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../lib/api';

export interface User {
  id: string;
  nome: string;
  email: string;
  plano: string;
  role: string;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (email: string, senha: string) => Promise<void>;
  register: (data: { nome: string; email: string; senha: string; plano: string }) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const persist = useCallback((t: string, u: User) => {
    localStorage.setItem('token', t);
    setToken(t);
    setUser(u);
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }
    authApi
      .me()
      .then((me) => setUser({ id: me.id, nome: me.nome, email: me.email, plano: me.plano, role: me.role }))
      .catch(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, [token]);

  const login = useCallback(
    async (email: string, senha: string) => {
      const res = await authApi.login(email, senha);
      persist(res.accessToken, {
        id: res.userId,
        nome: email.split('@')[0],
        email: res.email,
        plano: 'start',
        role: res.role,
      });
      const me = await authApi.me();
      setUser({ id: me.id, nome: me.nome, email: me.email, plano: me.plano, role: me.role });
    },
    [persist]
  );

  const register = useCallback(
    async (data: { nome: string; email: string; senha: string; plano: string }) => {
      const res = await authApi.register(data);
      persist(res.accessToken, {
        id: res.userId,
        nome: data.nome,
        email: res.email,
        plano: data.plano,
        role: res.role,
      });
      const me = await authApi.me();
      setUser({ id: me.id, nome: me.nome, email: me.email, plano: me.plano, role: me.role });
    },
    [persist]
  );

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
