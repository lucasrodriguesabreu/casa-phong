import { CalendarCheck, LogOut, MessageCircle, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const upcoming = [
  { icon: MessageCircle, title: 'Conectar WhatsApp', text: 'Vincule seu número para iniciar o atendimento.' },
  { icon: Building2, title: 'Cadastrar imóveis', text: 'Base usada pelo assistente para tirar dúvidas.' },
  { icon: CalendarCheck, title: 'Agenda de visitas', text: 'Visitas marcadas pelos clientes aparecem aqui.' },
];

export default function Dashboard() {
  const { broker, logout } = useAuth();
  const navigate = useNavigate();

  async function onLogout() {
    await logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="dash">
      <header className="dash__header">
        <Logo height={40} />
        <button className="btn btn--ghost" onClick={onLogout}>
          <LogOut size={16} /> Sair
        </button>
      </header>

      <main className="dash__main">
        <h1>Olá, {broker.name.split(' ')[0]}!</h1>
        <p className="muted">
          Sua conta está criada{broker.creci ? ` (CRECI ${broker.creci})` : ''}. Estes são os próximos passos do painel:
        </p>
        <div className="cards">
          {upcoming.map(({ icon: Icon, title, text }) => (
            <article className="card" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="badge">Em breve</span>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
