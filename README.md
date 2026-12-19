# Phong.it - Casa Phong

SaaS de atendimento via WhatsApp para corretores de imóveis. O logo atual (`client/src/assets/logo.png`) é provisório.

## Arquitetura

```
casa-phong/
├── client/            React + Vite (SPA)
│   └── src/
│       ├── api/         cliente HTTP (fetch + cookies)
│       ├── auth/        AuthContext e guards de rota
│       ├── components/  Logo, TextField, AuthLayout
│       ├── pages/       Landing, Login, Register, Dashboard
│       └── styles/
├── server/            API Node.js + Express
│   ├── db/
│   │   ├── migrations/  SQL versionado (NNN_nome.sql)
│   │   └── migrate.js   executor de migrations
│   └── src/
│       ├── config/        variáveis de ambiente
│       ├── controllers/   regras de cada endpoint
│       ├── repositories/  acesso ao MySQL (queries parametrizadas)
│       ├── middleware/    autenticação e validação (zod)
│       ├── routes/
│       └── services/      sessão (JWT em cookie httpOnly)
└── docker-compose.yml MySQL 8.4 para desenvolvimento
```

Fluxo: `React → /api (proxy do Vite) → Express → MySQL`.

### Autenticação

- Cadastro: nome, usuário, e-mail, WhatsApp, CRECI (opcional) e senha.
- Login por **nome de usuário ou e-mail** + senha (se o campo contém `@`, busca por e-mail).
- Senhas com bcrypt (custo 12); sessão em JWT dentro de cookie `httpOnly`, `SameSite=Lax` (`Secure` em produção).
- Rate limit nas rotas de login e cadastro, `helmet` e validação de entrada com zod.

### API

| Método | Rota                 | Descrição                |
| ------ | -------------------- | ------------------------ |
| POST   | `/api/auth/register` | Cria corretor e sessão   |
| POST   | `/api/auth/login`    | Login (usuário ou e-mail)|
| POST   | `/api/auth/logout`   | Encerra sessão           |
| GET    | `/api/auth/me`       | Corretor autenticado     |
| GET    | `/api/health`        | Verifica API e banco     |

## Como rodar

```bash
npm install
cp server/.env.example server/.env   # ajuste JWT_SECRET
npm run db:up                        # sobe o MySQL (Docker)
npm run db:migrate                   # cria as tabelas
npm run dev                          # API :3333 e site :5173
```

Novas tabelas: adicione um arquivo `server/db/migrations/00N_descricao.sql` e rode `npm run db:migrate`.
