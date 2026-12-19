import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <main className="auth">
      <aside className="auth__side">
        <Logo height={56} />
        <h2>Seu WhatsApp atendendo clientes 24 horas por dia.</h2>
        <ul>
          <li>Responde dúvidas sobre os seus imóveis</li>
          <li>Qualifica o interessado antes de chegar até você</li>
          <li>Marca visitas direto na sua agenda</li>
        </ul>
      </aside>

      <section className="auth__main">
        <div className="auth__mobile-logo">
          <Logo height={44} />
        </div>
        <div className="auth__card">
          <h1>{title}</h1>
          <p className="auth__subtitle">{subtitle}</p>
          {children}
          <p className="auth__footer">{footer}</p>
        </div>
        <Link to="/" className="auth__back">
          ← Voltar para o site
        </Link>
      </section>
    </main>
  );
}
