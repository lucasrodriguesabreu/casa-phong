import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [broker, setBroker] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .me()
      .then((data) => setBroker(data.broker))
      .catch(() => setBroker(null))
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (payload) => {
    const data = await api.login(payload);
    setBroker(data.broker);
  }, []);

  const register = useCallback(async (payload) => {
    const data = await api.register(payload);
    setBroker(data.broker);
  }, []);

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    setBroker(null);
  }, []);

  const value = useMemo(
    () => ({ broker, loading, login, register, logout }),
    [broker, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
