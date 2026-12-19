import bcrypt from 'bcryptjs';
import * as brokers from '../repositories/brokerRepository.js';
import { clearSessionCookie, setSessionCookie } from '../services/session.js';

const BCRYPT_COST = 12;

// Hash fictício para igualar o tempo de resposta quando o usuário não existe.
const DUMMY_HASH = bcrypt.hashSync('senha-inexistente', BCRYPT_COST);

export async function register(req, res) {
  const { password, ...data } = req.body;
  const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

  try {
    const broker = await brokers.create({ ...data, passwordHash });
    setSessionCookie(res, broker.id);
    res.status(201).json({ broker });
  } catch (err) {
    if (err.code !== 'ER_DUP_ENTRY') throw err;
    const field = ['username', 'email', 'whatsapp'].find((f) => err.sqlMessage.includes(`uq_brokers_${f}`));
    const labels = { username: 'Nome de usuário', email: 'E-mail', whatsapp: 'WhatsApp' };
    res.status(409).json({
      error: 'Cadastro já existente',
      fields: { [field ?? '_']: `${labels[field] ?? 'Dado'} já cadastrado` },
    });
  }
}

export async function login(req, res) {
  const { identifier, password } = req.body;
  const field = identifier.includes('@') ? 'email' : 'username';

  const broker = await brokers.findForLogin(field, identifier);
  const valid = await bcrypt.compare(password, broker?.passwordHash ?? DUMMY_HASH);

  if (!broker || !valid || broker.status !== 'active') {
    return res.status(401).json({ error: 'Usuário/e-mail ou senha incorretos' });
  }

  setSessionCookie(res, broker.id);
  const { passwordHash, status, ...publicBroker } = broker;
  res.json({ broker: publicBroker });
}

export function me(req, res) {
  res.json({ broker: req.broker });
}

export function logout(req, res) {
  clearSessionCookie(res);
  res.status(204).end();
}
