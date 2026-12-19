import { CalendarCheck, Clock, MessageCircle, Building2, UserCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';

const features = [
  {
    icon: MessageCircle,
    title: 'Atendimento imediato',
    text: 'Cada cliente que chama no seu WhatsApp recebe resposta na hora, de dia, à noite ou no fim de semana.',
  },
  {
    icon: Building2,
    title: 'Dúvidas sobre imóveis',
    text: 'Valores, metragem, localização, condomínio e documentação: o assistente responde com base no seu catálogo.',
  },
  {
    icon: CalendarCheck,
    title: 'Visitas agendadas',
    text: 'O cliente escolhe um horário livre e a visita entra direto na sua agenda, sem troca de mensagens.',
  },
  {
    icon: UserCheck,
    title: 'Clientes qualificados',
    text: 'Você recebe o interessado já com perfil, orçamento e imóvel de interesse. Foque em quem quer fechar.',
  },
];

const steps = [
  { n: '1', title: 'Crie sua conta', text: 'Cadastro rápido com seus dados de corretor.' },
  { n: '2', title: 'Conecte o WhatsApp', text: 'Vincule o número que você já usa com seus clientes.' },
  { n: '3', title: 'Cadastre seus imóveis', text: 'O assistente aprende com o seu portfólio.' },
  { n: '4', title: 'Receba visitas marcadas', text: 'Acompanhe tudo pelo painel.' },
];

export default function Landing() {
  return (
    <div className="landing">
      <header className="nav">
        <div className="container nav__inner">
          <Logo height={44} />
          <nav className="nav__actions">
            <Link to="/entrar" className="btn btn--ghost">
              Entrar
            </Link>
            <Link to="/cadastro" className="btn btn--primary">
              Criar conta
            </Link>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="pill">
              <Zap size={14} /> Para corretores de imóveis
            </span>
            <h1>
              Seu WhatsApp atende, tira dúvidas e <em>marca visitas</em> por você.
            </h1>
            <p>
              A Phong.it auxilia no atendimento aos seus clientes: responde perguntas sobre os imóveis, filtra
              interessados e agenda visitas, enquanto você se dedica ao que realmente fecha negócio.
            </p>
            <div className="hero__cta">
              <Link to="/cadastro" className="btn btn--primary btn--lg">
                Quero começar
              </Link>
              <Link to="/entrar" className="btn btn--outline btn--lg">
                Já tenho conta
              </Link>
            </div>
          </div>

          <div className="chat" aria-hidden="true">
            <div className="chat__header">
              <span className="chat__avatar">P</span>
              <div>
                <strong>Atendimento Phong.it</strong>
                <small>online</small>
              </div>
            </div>
            <div className="chat__body">
              <p className="msg msg--in">Oi! Vi o apartamento de 2 quartos no Jardins. Ainda está disponível?</p>
              <p className="msg msg--out">
                Olá! Está sim. São 68 m², 1 vaga, condomínio de R$ 780. Quer ver as fotos e a planta?
              </p>
              <p className="msg msg--in">Quero visitar, pode ser sábado?</p>
              <p className="msg msg--out">
                Claro! Tenho sábado às 10h ou 11h30. Qual prefere?
              </p>
              <p className="msg msg--in">10h está ótimo</p>
              <p className="msg msg--out">
                <CalendarCheck size={14} /> Visita confirmada para sábado, 10h. Enviei o endereço por aqui.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Tudo que você precisa para atender melhor</h2>
          <p className="section__lead">Menos tempo respondendo mensagens repetidas, mais tempo em visitas e negociações.</p>
          <div className="cards">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="card" key={title}>
                <span className="card__icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">Como funciona</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="steps__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container cta">
          <Clock size={28} />
          <h2>Pare de perder clientes por demora na resposta</h2>
          <p>Crie sua conta de corretor e prepare seu atendimento no WhatsApp.</p>
          <Link to="/cadastro" className="btn btn--light btn--lg">
            Criar minha conta
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <Logo height={32} />
          <small>© {new Date().getFullYear()} Phong.it. Todos os direitos reservados.</small>
        </div>
      </footer>
    </div>
  );
}
