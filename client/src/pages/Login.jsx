import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import TextField from '../components/TextField.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.identifier.trim()) next.identifier = 'Informe seu usuário ou e-mail';
    if (!form.password) next.password = 'Informe sua senha';
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      await login({ identifier: form.identifier, password: form.password });
      navigate('/painel', { replace: true });
    } catch (err) {
      setErrors({ ...err.fields, form: err.fields && Object.keys(err.fields).length ? undefined : err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Entrar"
      subtitle="Acesse sua conta de corretor."
      footer={
        <>
          Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate>
        {errors.form && (
          <div className="alert" role="alert">
            {errors.form}
          </div>
        )}
        <TextField
          label="Usuário ou e-mail"
          autoComplete="username"
          autoFocus
          value={form.identifier}
          onChange={set('identifier')}
          error={errors.identifier}
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
        />
        <button className="btn btn--primary btn--block" disabled={submitting}>
          {submitting ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </AuthLayout>
  );
}
