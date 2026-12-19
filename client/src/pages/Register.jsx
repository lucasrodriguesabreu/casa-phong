import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import TextField from '../components/TextField.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const initial = { name: '', username: '', email: '', whatsapp: '', creci: '', password: '' };

function maskPhone(value) {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(f) {
  const e = {};
  if (f.name.trim().length < 3) e.name = 'Informe seu nome completo';
  if (!/^[a-zA-Z0-9._]{3,30}$/.test(f.username.trim())) {
    e.username = '3 a 30 caracteres: letras, números, ponto ou sublinhado';
  }
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'E-mail inválido';
  if (!/^\d{10,11}$/.test(f.whatsapp.replace(/\D/g, ''))) e.whatsapp = 'Informe o WhatsApp com DDD';
  if (f.password.length < 8) e.password = 'Mínimo de 8 caracteres';
  else if (!/[A-Za-z]/.test(f.password) || !/\d/.test(f.password)) {
    e.password = 'Use letras e números';
  }
  return e;
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key, transform = (v) => v) => (e) =>
    setForm((f) => ({ ...f, [key]: transform(e.target.value) }));

  async function onSubmit(e) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      await register({
        ...form,
        username: form.username.trim(),
        whatsapp: `55${form.whatsapp.replace(/\D/g, '')}`,
      });
      navigate('/painel', { replace: true });
    } catch (err) {
      const hasFields = err.fields && Object.keys(err.fields).length > 0;
      setErrors({ ...err.fields, form: hasFields ? undefined : err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Criar conta de corretor"
      subtitle="Preencha seus dados para começar."
      footer={
        <>
          Já tem conta? <Link to="/entrar">Entrar</Link>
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
          label="Nome completo"
          autoComplete="name"
          autoFocus
          value={form.name}
          onChange={set('name')}
          error={errors.name}
        />
        <div className="grid-2">
          <TextField
            label="Nome de usuário"
            autoComplete="username"
            autoCapitalize="none"
            value={form.username}
            onChange={set('username')}
            error={errors.username}
          />
          <TextField
            label="CRECI (opcional)"
            value={form.creci}
            onChange={set('creci')}
            error={errors.creci}
            maxLength={20}
          />
        </div>
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={set('email')}
          error={errors.email}
        />
        <TextField
          label="WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(11) 99999-9999"
          value={form.whatsapp}
          onChange={set('whatsapp', maskPhone)}
          error={errors.whatsapp}
          hint="Número que será conectado ao atendimento."
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="new-password"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
          hint="Mínimo de 8 caracteres, com letras e números."
        />
        <button className="btn btn--primary btn--block" disabled={submitting}>
          {submitting ? 'Criando conta…' : 'Criar conta'}
        </button>
      </form>
    </AuthLayout>
  );
}
