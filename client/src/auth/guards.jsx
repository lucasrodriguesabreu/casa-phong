import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';

export function RequireAuth() {
  const { broker, loading } = useAuth();
  if (loading) return <div className="page-loading">Carregando…</div>;
  return broker ? <Outlet /> : <Navigate to="/entrar" replace />;
}

export function GuestOnly() {
  const { broker, loading } = useAuth();
  if (loading) return <div className="page-loading">Carregando…</div>;
  return broker ? <Navigate to="/painel" replace /> : <Outlet />;
}
